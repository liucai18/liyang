import {
  SEED_APPLICATIONS,
  SEED_APPOINTMENTS,
  SEED_CONVERSATIONS,
  SEED_FAVORITES,
  SEED_MESSAGES,
  SEED_PETS,
  SEED_SHELTERS,
  SEED_USER,
} from './seedData.ts';
import { getSupabase, isSupabaseConfigured } from './supabase.ts';

let seedPromise: Promise<void> | null = null;

export async function seedDatabase(force = false): Promise<{ seeded: boolean }> {
  const supabase = getSupabase();

  if (!force) {
    const { count, error } = await supabase
      .from('shelters')
      .select('id', { count: 'exact', head: true });
    if (error) {
      throw new Error(`查询 shelters 表失败，请确认已在 Supabase 执行 supabase/schema.sql: ${error.message}`);
    }
    if ((count ?? 0) > 0) {
      return { seeded: false };
    }
  }

  const { error: userErr } = await supabase
    .from('users')
    .upsert(SEED_USER, { onConflict: 'id' });
  if (userErr) throw new Error(`写入 users 失败: ${userErr.message}`);

  const { error: shelterErr } = await supabase
    .from('shelters')
    .upsert(SEED_SHELTERS, { onConflict: 'id' });
  if (shelterErr) throw new Error(`写入 shelters 失败: ${shelterErr.message}`);

  const { error: petErr } = await supabase
    .from('pets')
    .upsert(SEED_PETS, { onConflict: 'id' });
  if (petErr) throw new Error(`写入 pets 失败: ${petErr.message}`);

  const { error: favErr } = await supabase
    .from('favorites')
    .upsert(SEED_FAVORITES, { onConflict: 'user_id,pet_id' });
  if (favErr) throw new Error(`写入 favorites 失败: ${favErr.message}`);

  const { error: appErr } = await supabase
    .from('adoption_applications')
    .upsert(SEED_APPLICATIONS, { onConflict: 'id' });
  if (appErr) throw new Error(`写入 adoption_applications 失败: ${appErr.message}`);

  const { error: aptErr } = await supabase
    .from('appointments')
    .upsert(SEED_APPOINTMENTS, { onConflict: 'id' });
  if (aptErr) throw new Error(`写入 appointments 失败: ${aptErr.message}`);

  const { error: convErr } = await supabase
    .from('conversations')
    .upsert(SEED_CONVERSATIONS, { onConflict: 'id' });
  if (convErr) throw new Error(`写入 conversations 失败: ${convErr.message}`);

  const { error: msgErr } = await supabase
    .from('messages')
    .upsert(SEED_MESSAGES, { onConflict: 'id' });
  if (msgErr) throw new Error(`写入 messages 失败: ${msgErr.message}`);

  return { seeded: true };
}

export async function ensureSeeded(): Promise<void> {
  if (!isSupabaseConfigured()) return;
  if (!seedPromise) {
    seedPromise = seedDatabase(false)
      .then(() => undefined)
      .catch((err) => {
        seedPromise = null;
        throw err;
      });
  }
  return seedPromise;
}

const isCliRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  process.argv[1].endsWith('seed.ts');

if (isCliRun) {
  seedDatabase(true)
    .then(() => {
      console.log('✅ Supabase 数据库初始化种子数据成功！');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ 初始化失败:', err instanceof Error ? err.message : err);
      process.exit(1);
    });
}
