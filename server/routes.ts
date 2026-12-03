import crypto from 'crypto';
import express, { Request, Response } from 'express';
import {
  DbApplicationRow,
  DbAppointmentRow,
  DbConversationRow,
  DbMessageRow,
  DbPetRow,
  DbShelterRow,
  DbUserRow,
  mapApplication,
  mapAppointment,
  mapConversation,
  mapPet,
  mapShelter,
  mapUser,
} from './mappers.ts';
import { ensureSeeded, seedDatabase } from './seed.ts';
import { DEFAULT_AVATARS, DEFAULT_USER_ID, DISTRICT_OPTIONS } from './seedData.ts';
import { getSupabase, isSupabaseConfigured } from './supabase.ts';
import type { BootstrapData, ChatMessage, ShelterInfo } from '../src/types.ts';

export const apiRouter = express.Router();

function getUserId(req: Request): string {
  const headerId = req.header('x-user-id')?.trim();
  return headerId || DEFAULT_USER_ID;
}

function formatHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;
}

function formatTodayDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function resolveUserRow(userId: string): Promise<DbUserRow> {
  const supabase = getSupabase();
  const { data: found, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(`查询用户信息失败: ${error.message}`);
  }
  if (found) {
    return found as DbUserRow;
  }

  const { data: fallback, error: fbErr } = await supabase
    .from('users')
    .select('*')
    .eq('id', DEFAULT_USER_ID)
    .single();

  if (fbErr || !fallback) {
    throw new Error(`无法加载默认用户: ${fbErr?.message || '用户不存在'}`);
  }
  return fallback as DbUserRow;
}

async function loadConversationWithMessages(convRow: DbConversationRow) {
  const supabase = getSupabase();
  const { data: msgRows, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', convRow.id)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`查询消息失败: ${error.message}`);
  }

  const messages: ChatMessage[] = (msgRows as DbMessageRow[] | null)?.map((m) => ({
    id: m.id,
    sender: m.sender,
    text: m.text,
    timestamp: m.timestamp,
  })) ?? [];

  return mapConversation(convRow, messages);
}

async function loadBootstrap(requestedUserId: string): Promise<BootstrapData> {
  await ensureSeeded();
  const supabase = getSupabase();
  const userRow = await resolveUserRow(requestedUserId);
  const uid = userRow.id;

  const [
    sheltersRes,
    petsRes,
    favoritesRes,
    appsRes,
    aptsRes,
    convsRes,
  ] = await Promise.all([
    supabase.from('shelters').select('*').order('created_at', { ascending: true }),
    supabase.from('pets').select('*').order('created_at', { ascending: true }),
    supabase.from('favorites').select('pet_id').eq('user_id', uid),
    supabase
      .from('adoption_applications')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: false }),
    supabase
      .from('appointments')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: false }),
    supabase
      .from('conversations')
      .select('*')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false }),
  ]);

  if (sheltersRes.error) throw new Error(sheltersRes.error.message);
  if (petsRes.error) throw new Error(petsRes.error.message);
  if (favoritesRes.error) throw new Error(favoritesRes.error.message);
  if (appsRes.error) throw new Error(appsRes.error.message);
  if (aptsRes.error) throw new Error(aptsRes.error.message);
  if (convsRes.error) throw new Error(convsRes.error.message);

  const convRows = (convsRes.data || []) as DbConversationRow[];
  const convIds = convRows.map((c) => c.id);

  let messagesByConv: Record<string, ChatMessage[]> = {};
  if (convIds.length > 0) {
    const msgsRes = await supabase
      .from('messages')
      .select('*')
      .in('conversation_id', convIds)
      .order('created_at', { ascending: true });
    if (msgsRes.error) throw new Error(msgsRes.error.message);

    for (const row of (msgsRes.data || []) as DbMessageRow[]) {
      if (!messagesByConv[row.conversation_id]) {
        messagesByConv[row.conversation_id] = [];
      }
      messagesByConv[row.conversation_id].push({
        id: row.id,
        sender: row.sender,
        text: row.text,
        timestamp: row.timestamp,
      });
    }
  }

  const shelters: Record<string, ShelterInfo> = {};
  for (const s of (sheltersRes.data || []) as DbShelterRow[]) {
    shelters[s.id] = mapShelter(s);
  }

  return {
    user: mapUser(userRow),
    shelters,
    pets: ((petsRes.data || []) as DbPetRow[]).map(mapPet),
    favorites: (favoritesRes.data || []).map((f: { pet_id: string }) => f.pet_id),
    applications: ((appsRes.data || []) as DbApplicationRow[]).map(mapApplication),
    appointments: ((aptsRes.data || []) as DbAppointmentRow[]).map(mapAppointment),
    conversations: convRows.map((c) =>
      mapConversation(c, messagesByConv[c.id] || [])
    ),
    districts: DISTRICT_OPTIONS,
  };
}

apiRouter.get('/health', async (_req: Request, res: Response) => {
  if (!isSupabaseConfigured()) {
    res.status(503).json({
      ok: false,
      supabaseConfigured: false,
      connected: false,
      seeded: false,
      error: '未检测到 Supabase 配置，请在 .env 或 .env.local 设置 SUPABASE_URL 和 SUPABASE_SERVICE_ROLE_KEY',
    });
    return;
  }

  try {
    const supabase = getSupabase();
    const { count, error } = await supabase
      .from('shelters')
      .select('id', { count: 'exact', head: true });

    if (error) {
      res.status(500).json({
        ok: false,
        supabaseConfigured: true,
        connected: false,
        seeded: false,
        error: `Supabase 连接成功但数据表未就绪: ${error.message}`,
      });
      return;
    }

    if ((count ?? 0) === 0) {
      await ensureSeeded();
    }

    res.json({
      ok: true,
      supabaseConfigured: true,
      connected: true,
      seeded: true,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      supabaseConfigured: true,
      connected: false,
      seeded: false,
      error: err instanceof Error ? err.message : '未知错误',
    });
  }
});

apiRouter.post('/admin/seed', async (_req: Request, res: Response) => {
  try {
    const result = await seedDatabase(true);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '初始化数据库失败',
    });
  }
});

apiRouter.get('/bootstrap', async (req: Request, res: Response) => {
  try {
    const data = await loadBootstrap(getUserId(req));
    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '加载应用数据失败',
    });
  }
});

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

async function createWelcomeConversation(userId: string) {
  const supabase = getSupabase();
  const sysConvId = `conv-${userId}-system`;
  const { error: convErr } = await supabase.from('conversations').insert({
    id: sysConvId,
    user_id: userId,
    shelter_id: 'system',
    title: '领养小助手',
    verified: false,
    tag: '系统通知',
    tag_variant: 'system',
    is_system: true,
    last_message: '欢迎来到暖爪领养！提交申请后可在此追踪审核进度。',
    time_label: '刚刚',
    unread_count: 1,
    search_keywords: '领养小助手 系统通知',
    pet_id: 'doubao',
  });
  if (!convErr) {
    await supabase.from('messages').insert({
      id: `msg-welcome-${Date.now()}`,
      conversation_id: sysConvId,
      sender: 'system',
      text: '欢迎来到暖爪领养！您可以在发现页挑选心仪的毛孩子，提交申请后可在此实时查看审核进度。',
      timestamp: formatHHMM(),
    });
  }
}

apiRouter.post('/auth/login', async (req: Request, res: Response) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const phone = String(req.body?.phone || '').trim();
    const provider = String(req.body?.provider || '').trim();

    await ensureSeeded();
    const supabase = getSupabase();

    // Quick social login / register demo (Google / Facebook / Apple)
    if (provider === 'google' || provider === 'facebook' || provider === 'apple') {
      const bootstrap = await loadBootstrap(DEFAULT_USER_ID);
      res.json(bootstrap);
      return;
    }

    // Email + password login / auto-register
    if (email) {
      if (!email.includes('@') || !email.includes('.')) {
        res.status(400).json({ error: '请输入有效的邮箱地址' });
        return;
      }
      if (password.length < 4) {
        res.status(400).json({ error: '请输入至少 4 位登录密码' });
        return;
      }

      const { data: existing, error: findErr } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (findErr) {
        throw new Error(`查询账号失败: ${findErr.message}`);
      }

      let userId: string;
      if (existing) {
        const userRow = existing as DbUserRow;
        if (userRow.password_hash) {
          if (!verifyPassword(password, userRow.password_hash)) {
            res.status(401).json({ error: '邮箱或密码不正确' });
            return;
          }
        } else {
          await supabase
            .from('users')
            .update({ password_hash: hashPassword(password) })
            .eq('id', userRow.id);
        }
        userId = userRow.id;
      } else {
        const prefix = email.split('@')[0].replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g, '') || 'user';
        userId = `user-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
        const newUser = {
          id: userId,
          phone: null,
          email,
          password_hash: hashPassword(password),
          name: prefix.slice(0, 12),
          bio: '期待与毛孩子相遇',
          verified: true,
          city: '上海 · 徐汇区',
          district: '徐汇区',
          theme: 'warm',
          notify_push: true,
          avatar_warm: DEFAULT_AVATARS.avatarWarm,
          avatar_nature: DEFAULT_AVATARS.avatarNature,
          header_avatar_warm: DEFAULT_AVATARS.headerAvatarWarm,
          header_avatar_nature: DEFAULT_AVATARS.headerAvatarNature,
        };
        const { error: insertErr } = await supabase.from('users').insert(newUser);
        if (insertErr) {
          throw new Error(`创建账号失败: ${insertErr.message}`);
        }
        await createWelcomeConversation(userId);
      }

      const bootstrap = await loadBootstrap(userId);
      res.json(bootstrap);
      return;
    }

    // Legacy phone login fallback
    if (phone.length < 5) {
      res.status(400).json({ error: '请输入有效的邮箱地址或手机号码' });
      return;
    }

    const { data: existing, error: findErr } = await supabase
      .from('users')
      .select('*')
      .eq('phone', phone)
      .maybeSingle();

    if (findErr) {
      throw new Error(`查询账号失败: ${findErr.message}`);
    }

    let userId: string;
    if (existing) {
      userId = (existing as DbUserRow).id;
    } else {
      const sanitized = phone.replace(/[^a-zA-Z0-9]/g, '');
      userId = `user-${sanitized || Date.now()}`;
      const newUser = {
        id: userId,
        phone,
        email: null,
        password_hash: null,
        name: `暖爪用户${phone.slice(-4)}`,
        bio: '期待与毛孩子相遇',
        verified: true,
        city: '上海 · 徐汇区',
        district: '徐汇区',
        theme: 'warm',
        notify_push: true,
        avatar_warm: DEFAULT_AVATARS.avatarWarm,
        avatar_nature: DEFAULT_AVATARS.avatarNature,
        header_avatar_warm: DEFAULT_AVATARS.headerAvatarWarm,
        header_avatar_nature: DEFAULT_AVATARS.headerAvatarNature,
      };
      const { error: insertErr } = await supabase.from('users').insert(newUser);
      if (insertErr) {
        throw new Error(`创建账号失败: ${insertErr.message}`);
      }
      await createWelcomeConversation(userId);
    }

    const bootstrap = await loadBootstrap(userId);
    res.json(bootstrap);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '登录失败',
    });
  }
});

apiRouter.post('/auth/register', async (req: Request, res: Response) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const agreed = Boolean(req.body?.agreed);
    const theme = req.body?.theme === 'nature' ? 'nature' : 'warm';

    if (!name) {
      res.status(400).json({ error: '请填写您的昵称' });
      return;
    }
    if (!email || !email.includes('@') || !email.includes('.')) {
      res.status(400).json({ error: '请输入有效的邮箱地址' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: '请设置至少 6 位密码' });
      return;
    }
    if (!agreed) {
      res.status(400).json({ error: '请先阅读并同意服务协议与隐私政策' });
      return;
    }

    await ensureSeeded();
    const supabase = getSupabase();

    const { data: existing, error: findErr } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (findErr) {
      throw new Error(`检查邮箱失败: ${findErr.message}`);
    }
    if (existing) {
      res.status(409).json({ error: '该邮箱已注册，请返回直接登录' });
      return;
    }

    const userId = `user-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
    const newUser = {
      id: userId,
      phone: null,
      email,
      password_hash: hashPassword(password),
      name: name.slice(0, 20),
      bio: '期待与毛孩子相遇',
      verified: true,
      city: '上海 · 徐汇区',
      district: '徐汇区',
      theme,
      notify_push: true,
      avatar_warm: DEFAULT_AVATARS.avatarWarm,
      avatar_nature: DEFAULT_AVATARS.avatarNature,
      header_avatar_warm: DEFAULT_AVATARS.headerAvatarWarm,
      header_avatar_nature: DEFAULT_AVATARS.headerAvatarNature,
    };

    const { error: insertErr } = await supabase.from('users').insert(newUser);
    if (insertErr) {
      throw new Error(`注册账号失败: ${insertErr.message}`);
    }

    await createWelcomeConversation(userId);
    const bootstrap = await loadBootstrap(userId);
    res.status(201).json(bootstrap);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '注册失败',
    });
  }
});

apiRouter.patch('/user/profile', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));

    const patch: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (typeof req.body?.name === 'string' && req.body.name.trim()) {
      patch.name = req.body.name.trim();
    }
    if (typeof req.body?.bio === 'string') {
      patch.bio = req.body.bio.trim();
    }
    if (typeof req.body?.city === 'string' && req.body.city.trim()) {
      patch.city = req.body.city.trim();
    }
    if (typeof req.body?.district === 'string' && req.body.district.trim()) {
      patch.district = req.body.district.trim();
      patch.city = `上海 · ${req.body.district.trim()}`;
    }
    if (req.body?.theme === 'warm' || req.body?.theme === 'nature') {
      patch.theme = req.body.theme;
    }
    if (typeof req.body?.notifyPush === 'boolean') {
      patch.notify_push = req.body.notifyPush;
    }

    const { data, error } = await supabase
      .from('users')
      .update(patch)
      .eq('id', userRow.id)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(error?.message || '更新个人资料失败');
    }

    res.json({ user: mapUser(data as DbUserRow) });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '更新个人资料失败',
    });
  }
});

apiRouter.get('/pets', async (req: Request, res: Response) => {
  try {
    await ensureSeeded();
    const supabase = getSupabase();
    const species = String(req.query.species || '').trim();
    const q = String(req.query.q || '').trim().toLowerCase();

    let query = supabase.from('pets').select('*').order('created_at', { ascending: true });
    if (species && species !== 'all') {
      query = query.eq('species', species);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);

    let pets = ((data || []) as DbPetRow[]).map(mapPet);
    if (q) {
      pets = pets.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.breed.toLowerCase().includes(q) ||
          p.cityDistrict.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    res.json({ pets });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '获取宠物列表失败',
    });
  }
});

apiRouter.post('/favorites/toggle', async (req: Request, res: Response) => {
  try {
    const petId = String(req.body?.petId || '').trim();
    if (!petId) {
      res.status(400).json({ error: '缺少 petId 参数' });
      return;
    }

    const desired =
      typeof req.body?.desired === 'boolean' ? req.body.desired : undefined;
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));

    let isFavorite = false;

    if (desired === true) {
      const { error: upsertErr } = await supabase
        .from('favorites')
        .upsert(
          { user_id: userRow.id, pet_id: petId },
          { onConflict: 'user_id,pet_id', ignoreDuplicates: true }
        );
      if (upsertErr) throw new Error(upsertErr.message);
      isFavorite = true;
    } else if (desired === false) {
      const { error: delErr } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userRow.id)
        .eq('pet_id', petId);
      if (delErr) throw new Error(delErr.message);
      isFavorite = false;
    } else {
      // Atomic toggle: try delete first; if no row was deleted, upsert it.
      const { data: deletedRows, error: delErr } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userRow.id)
        .eq('pet_id', petId)
        .select('pet_id');
      if (delErr) throw new Error(delErr.message);

      if ((deletedRows?.length ?? 0) > 0) {
        isFavorite = false;
      } else {
        const { error: upsertErr } = await supabase
          .from('favorites')
          .upsert(
            { user_id: userRow.id, pet_id: petId },
            { onConflict: 'user_id,pet_id', ignoreDuplicates: true }
          );
        if (upsertErr) throw new Error(upsertErr.message);
        isFavorite = true;
      }
    }

    const { data: favRows, error: listErr } = await supabase
      .from('favorites')
      .select('pet_id')
      .eq('user_id', userRow.id);
    if (listErr) throw new Error(listErr.message);

    res.json({
      petId,
      isFavorite,
      favorites: Array.from(
        new Set((favRows || []).map((f: { pet_id: string }) => f.pet_id))
      ),
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '更新收藏失败',
    });
  }
});

apiRouter.post('/applications', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));

    const petId = String(req.body?.petId || '').trim();
    const applicantName = String(req.body?.applicantName || '').trim();
    const applicantPhone = String(req.body?.applicantPhone || '').trim();

    if (!petId || !applicantName || applicantPhone.length < 7) {
      res.status(400).json({ error: '请完整填写领养人姓名和有效联系电话' });
      return;
    }

    const { data: petData, error: petErr } = await supabase
      .from('pets')
      .select('*')
      .eq('id', petId)
      .single();
    if (petErr || !petData) {
      res.status(404).json({ error: '未找到对应的宠物信息' });
      return;
    }
    const pet = petData as DbPetRow;

    const { data: shelterData } = await supabase
      .from('shelters')
      .select('*')
      .eq('id', pet.shelter_id)
      .maybeSingle();
    const shelter = (shelterData as DbShelterRow | null) ?? {
      id: pet.shelter_id,
      name: '暖爪流浪动物救助站',
      address: '上海徐汇区 · 暖爪公益基地',
    };

    const visitSlot = String(req.body?.visitSlot || '本周六 14:00');
    const submittedAt = String(req.body?.submittedAt || formatTodayDate());
    const appRow = {
      id: `app-${userRow.id}-${pet.id}`,
      user_id: userRow.id,
      pet_id: pet.id,
      pet_name: pet.name,
      pet_thumb: pet.cover_image,
      pet_breed_age: `${pet.breed} · ${pet.age} · ${pet.gender === 'male' ? '男孩' : '女孩'}`,
      shelter_name: `${shelter.name} · 预计1-2个工作日反馈`,
      status: 'pending',
      status_label: '机构初审中',
      estimate_text: `${shelter.name} · 预计1-2个工作日反馈`,
      current_step: 2,
      applicant_name: applicantName,
      applicant_phone: applicantPhone,
      housing_type: String(req.body?.housingType || '自有住房'),
      experience: String(req.body?.experience || '新手初次养宠'),
      family_consent: Boolean(req.body?.familyConsent ?? true),
      daily_routine:
        String(req.body?.dailyRoutine || '').trim() ||
        '朝九晚六规律作息，每天早晚陪伴互动，会定期带它接种疫苗与体检。',
      balcony_safe: String(req.body?.balconySafe || '已全屋封窗'),
      monthly_budget: String(req.body?.monthlyBudget || '800 - 1500 元'),
      emergency_plan: String(req.body?.emergencyPlan || '家人可协助照看'),
      visit_slot: visitSlot,
      submitted_at: submittedAt,
    };

    const { data: savedApp, error: appErr } = await supabase
      .from('adoption_applications')
      .upsert(appRow, { onConflict: 'user_id,pet_id' })
      .select('*')
      .single();

    if (appErr || !savedApp) {
      throw new Error(appErr?.message || '保存领养申请失败');
    }

    await supabase
      .from('pets')
      .update({ status: 'pending' })
      .eq('id', pet.id)
      .eq('status', 'available');

    const aptRow = {
      id: `apt-${userRow.id}-${pet.id}-${Date.now()}`,
      user_id: userRow.id,
      title: `${shelter.name}线下见面`,
      subtitle: `与「${pet.name}」互动 · ${shelter.address}`,
      time_badge: visitSlot,
      status_text: '待确认',
      is_confirmed: false,
      pet_id: pet.id,
      pet_name: pet.name,
      pet_thumb: pet.cover_image,
      shelter_id: shelter.id,
      location: shelter.address,
      notes: '已提交领养申请，机构初审通过后将按此时间安排见面互动。',
    };

    const { data: savedApt, error: aptErr } = await supabase
      .from('appointments')
      .insert(aptRow)
      .select('*')
      .single();

    if (aptErr || !savedApt) {
      throw new Error(aptErr?.message || '创建见面预约失败');
    }

    // Update or create system notification conversation
    let systemConversation = null;
    const { data: sysConv } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', userRow.id)
      .eq('is_system', true)
      .maybeSingle();

    const sysMsgText = `您提交的「${pet.name}」领养申请已送达${shelter.name}，当前处于机构初审中。`;
    const sysLastMsg = `您的「${pet.name}」领养申请已提交，进入初审阶段`;

    if (sysConv) {
      const conv = sysConv as DbConversationRow;
      await supabase.from('messages').insert({
        id: `sys-${Date.now()}`,
        conversation_id: conv.id,
        sender: 'system',
        text: sysMsgText,
        timestamp: '刚刚',
      });

      const { data: updatedConv } = await supabase
        .from('conversations')
        .update({
          last_message: sysLastMsg,
          time_label: '刚刚',
          unread_count: (conv.unread_count || 0) + 1,
          pet_id: pet.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', conv.id)
        .select('*')
        .single();

      if (updatedConv) {
        systemConversation = await loadConversationWithMessages(
          updatedConv as DbConversationRow
        );
      }
    }

    res.status(201).json({
      application: mapApplication(savedApp as DbApplicationRow),
      appointment: mapAppointment(savedApt as DbAppointmentRow),
      systemConversation,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '提交领养申请失败',
    });
  }
});

apiRouter.patch('/appointments/:id/confirm', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));
    const aptId = req.params.id;

    const { data, error } = await supabase
      .from('appointments')
      .update({ is_confirmed: true, status_text: '已确认' })
      .eq('id', aptId)
      .eq('user_id', userRow.id)
      .select('*')
      .single();

    if (error || !data) {
      res.status(404).json({ error: error?.message || '未找到预约记录' });
      return;
    }

    res.json({ appointment: mapAppointment(data as DbAppointmentRow) });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '确认预约失败',
    });
  }
});

apiRouter.post('/conversations/:id/read', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));

    const { error } = await supabase
      .from('conversations')
      .update({ unread_count: 0 })
      .eq('id', req.params.id)
      .eq('user_id', userRow.id);

    if (error) throw new Error(error.message);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '标记已读失败',
    });
  }
});

apiRouter.post('/conversations/contact', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));
    const shelterId = String(req.body?.shelterId || '').trim();
    const petId = String(req.body?.petId || '').trim();

    if (!shelterId) {
      res.status(400).json({ error: '缺少 shelterId' });
      return;
    }

    const { data: existing } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', userRow.id)
      .eq('shelter_id', shelterId)
      .maybeSingle();

    if (existing) {
      const { data: updated, error: updErr } = await supabase
        .from('conversations')
        .update({
          unread_count: 0,
          pet_id: petId || (existing as DbConversationRow).pet_id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', (existing as DbConversationRow).id)
        .select('*')
        .single();
      if (updErr || !updated) throw new Error(updErr?.message || '打开对话失败');

      const conversation = await loadConversationWithMessages(
        updated as DbConversationRow
      );
      res.json({ conversation });
      return;
    }

    const { data: shelterData } = await supabase
      .from('shelters')
      .select('*')
      .eq('id', shelterId)
      .maybeSingle();
    if (!shelterData) {
      res.status(404).json({ error: '未找到救助站信息' });
      return;
    }
    const shelter = shelterData as DbShelterRow;

    const { data: petData } = petId
      ? await supabase.from('pets').select('name').eq('id', petId).maybeSingle()
      : { data: null };
    const petName = (petData as { name?: string } | null)?.name || '毛孩子';

    const convId = `conv-${userRow.id}-${shelter.id}-${Date.now()}`;
    const greeting = `您好！欢迎咨询「${petName}」的领养详情，有什么想了解的都可以问我哦。`;

    const { data: createdConv, error: createErr } = await supabase
      .from('conversations')
      .insert({
        id: convId,
        user_id: userRow.id,
        shelter_id: shelter.id,
        title: shelter.name,
        verified: shelter.verified,
        tag: shelter.verified ? null : '个人救助',
        tag_variant: shelter.verified ? null : 'personal',
        avatar_warm: shelter.avatar_warm,
        avatar_nature: shelter.avatar_nature,
        is_system: false,
        last_message: greeting,
        time_label: '刚刚',
        unread_count: 0,
        search_keywords: `${shelter.name} ${petName}`,
        pet_id: petId || null,
      })
      .select('*')
      .single();

    if (createErr || !createdConv) {
      throw new Error(createErr?.message || '创建对话失败');
    }

    await supabase.from('messages').insert({
      id: `msg-${Date.now()}`,
      conversation_id: convId,
      sender: 'them',
      text: greeting,
      timestamp: '刚刚',
    });

    const conversation = await loadConversationWithMessages(
      createdConv as DbConversationRow
    );
    res.status(201).json({ conversation });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '联系救助人失败',
    });
  }
});

apiRouter.post('/conversations/:id/messages', async (req: Request, res: Response) => {
  try {
    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req));
    const convId = req.params.id;
    const text = String(req.body?.text || '').trim();

    if (!text) {
      res.status(400).json({ error: '消息内容不能为空' });
      return;
    }

    const { data: convData, error: convErr } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', convId)
      .eq('user_id', userRow.id)
      .single();

    if (convErr || !convData) {
      res.status(404).json({ error: '未找到会话' });
      return;
    }

    const conv = convData as DbConversationRow;
    if (conv.is_system) {
      res.status(400).json({ error: '系统通知不支持回复' });
      return;
    }

    const nowTime = formatHHMM();
    const userMsgRow = {
      id: `msg-${Date.now()}`,
      conversation_id: conv.id,
      sender: 'me' as const,
      text,
      timestamp: nowTime,
    };

    const { error: msgErr } = await supabase.from('messages').insert(userMsgRow);
    if (msgErr) throw new Error(msgErr.message);

    let replyText =
      '收到您的消息啦！我们每天 10:00-18:00 都安排有志愿者接待，欢迎预约线下互动。';
    if (text.includes('证件')) {
      replyText = '线下看宠请携带本人有效身份证件，如后续正式签署领养协议还需核验居住证明哦。';
    } else if (text.includes('喂食') || text.includes('吃')) {
      replyText = '目前日常喂食天然主粮搭配少量冻干和罐头，饮水也很规律，见面时可以详细给您看清单~';
    }

    const replyMsgRow = {
      id: `reply-${Date.now() + 1}`,
      conversation_id: conv.id,
      sender: 'them' as const,
      text: replyText,
      timestamp: '刚刚',
    };

    const { error: replyErr } = await supabase.from('messages').insert(replyMsgRow);
    if (replyErr) throw new Error(replyErr.message);

    const { data: updatedConv, error: updErr } = await supabase
      .from('conversations')
      .update({
        last_message: replyText,
        time_label: '刚刚',
        unread_count: 0,
        updated_at: new Date().toISOString(),
      })
      .eq('id', conv.id)
      .select('*')
      .single();

    if (updErr || !updatedConv) {
      throw new Error(updErr?.message || '更新会话状态失败');
    }

    const conversation = await loadConversationWithMessages(
      updatedConv as DbConversationRow
    );

    res.status(201).json({
      userMessage: {
        id: userMsgRow.id,
        sender: userMsgRow.sender,
        text: userMsgRow.text,
        timestamp: userMsgRow.timestamp,
      },
      replyMessage: {
        id: replyMsgRow.id,
        sender: replyMsgRow.sender,
        text: replyMsgRow.text,
        timestamp: replyMsgRow.timestamp,
      },
      conversation,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '发送消息失败',
    });
  }
});

apiRouter.post('/shelter-requests', async (req: Request, res: Response) => {
  try {
    const orgName = String(req.body?.orgName || '').trim();
    const contact = String(req.body?.contact || '').trim();

    if (!orgName || !contact) {
      res.status(400).json({ error: '请填写机构名称和联系方式' });
      return;
    }

    const supabase = getSupabase();
    const userRow = await resolveUserRow(getUserId(req)).catch(() => null);

    const requestRow = {
      id: `sjr-${Date.now()}`,
      user_id: userRow?.id || null,
      org_name: orgName,
      contact,
      status: 'pending',
    };

    const { data, error } = await supabase
      .from('shelter_join_requests')
      .insert(requestRow)
      .select('*')
      .single();

    if (error) throw new Error(error.message);

    res.status(201).json({ ok: true, request: data });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : '提交入驻申请失败',
    });
  }
});
