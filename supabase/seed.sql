-- 暖爪领养 (Warm Paws Adoption) Initial Seed Data
-- Run after supabase/schema.sql in Supabase Dashboard -> SQL Editor

INSERT INTO public.users (
  id, phone, email, name, bio, verified, city, district, theme, notify_push,
  avatar_warm, avatar_nature, header_avatar_warm, header_avatar_nature
) VALUES (
  'user-default',
  '13800136210',
  'example@mail.com',
  '林小暖',
  '期待与毛孩子相遇',
  TRUE,
  '上海 · 徐汇区',
  '徐汇区',
  'warm',
  TRUE,
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC5hcz7CinuL2c4b-YnW2KRKcfUwRq9_Bz0fdnwYAjV0ySaUIWAJVoArvaMkvauy2Y-R10beZE3R5_29b6lR1L3jPY0bykNaiQICiN4pX5FiaPUttbKl2v7quLtaP7yhVcv7BPJW6zk8b0l87C1410X8qGP46up5vbsZhdN2UhzhM7P8Z5Tvau1Q-euZHBU4VOaA80OO36RikINnQ1FrXuLOLbq5cEk43yxu5Zz2wk',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBkJsLksmCLo2XBoZZV0waEgTnyttHhzY7dL_pFHhJlOVs5cSWcjYSxr0osfd9VChtEhevXSdG1jIBYdciyNL3w4WwRcDZE-SgTJYgXn6DmbMJIdGCl0P1dgxR1KWs-Ruw4ISxCijXkqASeHEeazd5E1f_uifirH1GGvHF2C1HfFwVtE3F-R81XDfKAUj-xE6qm-6gFrGdEvXKnscTZx8rBmQ50hrK6tkeuMrRWu8s',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlDpZyXXAl3cymiXvpgr9GvjGKENMZnBbmciaMhVB9V-MDTAnvNP1mUltY1_NM8JPAwRGzOKKCWD1BkfHWlVUZmMbktmhLpp0HGbk9g6oVeoGhYeVifl2HxIc9JJDbBgF8a3Y-378lNXjeu1eyJJdD2_msPDZvV4k0ELldCWlP4l7KtxQ24U3HDctJWza1pmZ7LpGpWsZDRW35NPyTazWGMo1OA23Ev6M7-OLGXw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDl09iRkoNqma46P4d_bSgsveLgfO9pR43FkajFmalNUCtOUmyG4osDo0zXuD1TVzDT2o9OKnctdLJZpaXp6MCipYRhtxQ3tKLPnqWIfXFIOlMvJxwWvZa3yYSLB5ZGXELv0AxFDn2VsMSd4sXKEwen9Ajf0o_v_5rE0q3oKVU3iEPY0MBhIiyutv3pskPpcDjY7P8kn1fCu-AAn0hOvoeJmLKpin0JVmh-b5o23Pc'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.shelters (
  id, name, verified, badge_text, reply_rate_text, avatar_warm, avatar_nature, address
) VALUES
(
  'nuanzhua',
  '暖爪流浪动物救助站',
  TRUE,
  '已认证救助机构 · 回复率 98%',
  '通常 15 分钟内回复',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBIR03A4S9ntJYumr-09iMIqvV9tU7a1vxpJpKULSHBwxsZ-i43eYO2S7msNTLfOrUWohuvtOVrV0ubXkNuwRioLqjUt6mXUWHTbekbxp9AVjyMuaFbHpcS5ttxNyx58vyfcJJSAqgK7VWSxhsPP36inPA-6wpwiMwDQRm-XHO0IMt44NHYEiM4enlrhn1QR9sM7--5WoocVZbRuYYkPVYHscR2wtg8FwwWC0VDb54',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBsp9YnWPaTynLy6lOPGfZVG-QK2wV41MewnPwd27nFu0Y3QaLuYCkulSD3pB_gsRAmupl8jmFQzmgBhF6ljzGNfaXMfj0H73fZGm4dmaeZ3xUZl1n_gMJbf8QiJuXWAJRjtzxZo6uTTKALyWzAFkludPGT0iXeZoW0Ie1uxYiMUUq7gSfpgpcBZj7RmQonLtXokC6XDpoq4KuTU3RdLclQ_GPjURnWtdWIEhRIjdA',
  '上海徐汇区 · 暖爪公益基地 2 号楼'
),
(
  'lin',
  '林小姐',
  FALSE,
  '个人救助 · 回复率 95%',
  '活跃于今天',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA8I04wTAff6nzI03MaDmnkAI_NKbAUbU8Ui45dxiiXgHpY6I1XPxPl7BUFks0XBicj-xS-DaR2lPRWTXqYvOfjA7L6VOs2qg2lw8UMKh4kGSrugHLmSJvZM3QH-0EkzRN1tcMC0UbvgVec6o9VOqXcwemKh4yV7_ZliY0-_qtbnQGWlABxpOQ9WK-h-jYQ2EVxiYjhwV2UHR57shT3lXDQR1HXBa-nh0tTWzfK5yE',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFXQTH1tpBH-P6eF18Rw4UC8RaF_7r17PIsfGp9kM6LMh4Dzagvq2PYzzlOshGbcuDZmh5laEFlMBh5AKTgSKVT1gYrtbKmgTUIFedBZ6muihDKA_qBFVxGp53eWy-Rv9hJAdggmYGMDQSaQSF9nDPDPQD9bKtU37Ggu6ZqfPYc5Onr5MFwTAySnoZ5IUrMLOqcQeEvYKT-O8PWM4zxcXAlXZQfTqD2Qii679LUY',
  '上海徐汇区 · 安福路社区领养点'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.pets (
  id, name, species, breed, gender, age, distance, city_district,
  tags, health_vaccinated, health_neutered, health_dewormed,
  story, cover_image, gallery, shelter_id, featured_in_application, status
) VALUES
(
  'doubao',
  '豆包',
  'dog',
  '柯基犬 / 金毛混血',
  'male',
  '8个月',
  '1.2km',
  '上海 · 徐汇区',
  ARRAY['粘人', '已绝育', '已疫苗'],
  TRUE, TRUE, TRUE,
  '豆包是个爱笑的小太阳，今年刚满8个月。刚来到救助站时有点怕生，但只要给它一个软软的毛绒玩具，它就会立刻摇着尾巴靠过来。它性格温顺亲人，喜欢在午后晒着太阳打盹，也已经学会了定点上厕所和基础的“坐下”口令，正在期待一个永远温暖的家。',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCdrZMSoOxkTwLwtoA19WcgdoxRUwrsfCfkbL44DU_r4V6p3ShEAgUJSwEKCA4cg_PqQ9SNV-4q58Y9LFIsEovgUVKfJENF5nY3zsp2lupuJP6v94PQb8LWlEXZOIjRYpf5ejQAGURipwQIUP7BepHKlJ4UQcfr1WQfRKYIXa92sbxKHIiZ34ZBBbxRD1h7Tw6AlNbi5cXF1XyqXaqvj93YRzPuc_fojeH9Yl_zCL8',
  ARRAY[
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA1aRLAfb1VFN3Z_y-6Pbb29FF_JxMjywhiAF45WeQPCj0XIbx6kcMwH1h7vISMjHJO0nVz23N5mPeWxXGauGOMAJRSnbQmVnslJzpU4Rkkv77xvaIVF1uTRlGSAbowupxqp_-BuAinztJbdjXt_s25h-8lABubzR0XqonrABpdrXkyxDh6VKjgcPvD3f6yoy_ZgZPXQXVNnJFuArX8Nfjs_5R3WVbMGg4goWb3l4M',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBytETISTf2Z29OJMY1EEqrs-YpEN7cmxeQ8JqyNlUetutSCtkIol8hD4_2N2o4n9cJpLyU5Ak8wsOKtbAPHkxmyWZl8CLSii5D33jh44gGUSk88D3q-gihNzHsj_vnZyM6VSto2PXZFcKny9wgVB9IzdfhDHIfvfprjmnmtFhNrXofTMT9eWX0SZ3IQafhcO4r4y0R1WfE9jIB9WNbJk6kmD01edoTkXmaLdM6d4I',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDrRuSJj7b3c5jH_aZif8nOqNdhRlDGjxYBTARAIS8SNMjX-7ggQJzDhgZa4T4MPfGehbhIeH3zp0uX6SR9EuWlNkgTfGlUUT9fiw58Go-lJM9IJBf7hlDz30A7jrWRMzQ_VSWacpS68ANSZovagh1MqSvaccZfnZxx1dCyDs9KgJIEt13gx7XE2vuhD56T-mWd_C23wg7PL8JU26lnU_Tnl3-OWhECE3MoDbsk1rM'
  ],
  'nuanzhua',
  TRUE,
  'available'
),
(
  'naitang',
  '奶糖',
  'cat',
  '英短金渐层',
  'female',
  '8个月',
  '1.8km',
  '上海 · 徐汇区',
  ARRAY['亲人', '爱撒娇', '已疫苗'],
  TRUE, FALSE, TRUE,
  '奶糖是一只软萌的金渐层小姑娘，声音像奶糕一样甜。最喜欢窝在阳光下的亚麻抱枕上踩奶呼噜，不怕生人，看到逗猫棒会立刻变成小跳跳虎。刚完成全身基础体检，各项指标都很健康，适合新手铲屎官。',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCXEi5ZNGtRwnG0U8k2bQqE9LwDbcgAXsVA5Xsk4evE17rlZm2if68ZOP3d2lV9aYaL5j4CKLD_kXuM1C6NXbJfgJrRix8v8MZqUfHxDC8ihQwVNQzHdUEL6QhkE6sDXtHc-M2pd30EycAoxCf-4YEKKa7SMo2zP7XKA697JlanMMe0sgaivbK5T4UGC2g4eX3wN6oKYLeWfIkKU6RL69kE-stZf_AZ-QMusJNW5CI',
  ARRAY[
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCXEi5ZNGtRwnG0U8k2bQqE9LwDbcgAXsVA5Xsk4evE17rlZm2if68ZOP3d2lV9aYaL5j4CKLD_kXuM1C6NXbJfgJrRix8v8MZqUfHxDC8ihQwVNQzHdUEL6QhkE6sDXtHc-M2pd30EycAoxCf-4YEKKa7SMo2zP7XKA697JlanMMe0sgaivbK5T4UGC2g4eX3wN6oKYLeWfIkKU6RL69kE-stZf_AZ-QMusJNW5CI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0'
  ],
  'lin',
  FALSE,
  'available'
),
(
  'oreo',
  '奥利奥',
  'cat',
  '奶牛猫',
  'male',
  '2岁',
  '2.4km',
  '上海 · 静安区',
  ARRAY['活泼', '干饭王', '已绝育'],
  TRUE, TRUE, TRUE,
  '奥利奥是一只穿着小西装的聪明奶牛猫，精力充沛又极其通人性。每天都会在门口迎接志愿者回家，吃猫粮从不挑食，会自己用饮水机喝水，也和救助站的其他小猫相处融洽。',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDJWrlNzfqrNtf92KyseVwSXZ1FhMXlLkW3rU4bQCNvh9230fPs20VcuZSGNxyZWMywPxl9KQLjiKqIgxUdpqtoEdI9IMjf4ToBXi6no9jUm5AY2u3wOj0NZ8RpsoQIO0Vlw_-j0lecrq8ie_K3PXKNFn4s8svQIcYlJ-b0uFJAa7DzbGlQ6U-xxU_kEQQfX_9zdqYUT35bnWepcb3CqF-SvhPavk2MATqRS2n6Jfs',
  ARRAY[
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDJWrlNzfqrNtf92KyseVwSXZ1FhMXlLkW3rU4bQCNvh9230fPs20VcuZSGNxyZWMywPxl9KQLjiKqIgxUdpqtoEdI9IMjf4ToBXi6no9jUm5AY2u3wOj0NZ8RpsoQIO0Vlw_-j0lecrq8ie_K3PXKNFn4s8svQIcYlJ-b0uFJAa7DzbGlQ6U-xxU_kEQQfX_9zdqYUT35bnWepcb3CqF-SvhPavk2MATqRS2n6Jfs',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAq4lIY78wGBNjcxKul93g2otWJx2vCd2q1DKcRH3OwUyERG-fX777qNBlH7vrN_X6CdeEItCqk2EqOD4Mrxn81qBnYw9CnH1jxSPwp22YVVH3ayvSu0QNeeh2efSzpUSGR5e7_-aQ1A3mi5vUFlvao3OfC91L-yHXycBqkUlTlPw3myCQiNarYTh7f68mX-mA9_JcBX05yhkmZxwdyvrN9vMOwF7S1u1Aq3ynAJ3Y'
  ],
  'nuanzhua',
  FALSE,
  'available'
),
(
  'nuomi',
  '糯米',
  'small',
  '垂耳兔',
  'female',
  '6个月',
  '3.1km',
  '上海 · 长宁区',
  ARRAY['安静', '温顺', '爱吃草'],
  TRUE, FALSE, TRUE,
  '糯米是一只奶油白色的荷兰垂耳兔，性格安静温顺，喜欢被轻轻抚摸额头。每天最开心的事就是吃提摩西草和在软垫上打盹，已习惯使用兔子厕所，非常适合安静的居家环境。',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCL4xqe0ojBXHrTt7wQhzyWbRObi2pRgaD00kMVczRMsg7L13yakt6bAMKExrB4-CgNXdOx2Xid_oZ-ndlS8_TE8tTm-lO0p8VcYS1_qkVpp26G6F94Q3vegkeIR3Kgeuue1-H0T1yYJBjr_vUfSKz1Z_fL2MqsO3jhHX25lmF21oAae3PGB4sh5uNZEQq8hAdYf_a6DOWnHfzmYQ0OsvjKVHwHqL_c5lf_nkh374A',
  ARRAY[
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCL4xqe0ojBXHrTt7wQhzyWbRObi2pRgaD00kMVczRMsg7L13yakt6bAMKExrB4-CgNXdOx2Xid_oZ-ndlS8_TE8tTm-lO0p8VcYS1_qkVpp26G6F94Q3vegkeIR3Kgeuue1-H0T1yYJBjr_vUfSKz1Z_fL2MqsO3jhHX25lmF21oAae3PGB4sh5uNZEQq8hAdYf_a6DOWnHfzmYQ0OsvjKVHwHqL_c5lf_nkh374A'
  ],
  'lin',
  FALSE,
  'available'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.favorites (user_id, pet_id) VALUES
  ('user-default', 'doubao'),
  ('user-default', 'naitang')
ON CONFLICT (user_id, pet_id) DO NOTHING;

INSERT INTO public.adoption_applications (
  id, user_id, pet_id, pet_name, pet_thumb, pet_breed_age, shelter_name,
  status, status_label, estimate_text, current_step, applicant_name, applicant_phone,
  housing_type, experience, family_consent, daily_routine, balcony_safe,
  monthly_budget, emergency_plan, visit_slot, submitted_at
) VALUES
(
  'app-doubao',
  'user-default',
  'doubao',
  '豆包',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAqK468PFBGHY6h7fbrL6ug11fL7w45PFwDbeMl4n9v0vr65kcCZlm1caEHZrWPfC_ljtTAQ4kdDYA2_4hdV8CrYyxOy_ixevzGNL6vKuH24_28M2jWMNLepyQruVuwfzOuWtHuA9aGb7uRiobIwCbtNBmg8_g4ynUz2oVk8H_VfO-tBr49P-kgs2XOcQ8OlpXjYilYcx6Kqv_ovyGWGrndQtx84TIlkraO5t-PDng',
  '金毛寻回犬 · 8个月 · 男孩',
  '暖阳流浪动物救助站 · 预计1-2个工作日反馈',
  'pending',
  '机构初审中',
  '暖阳流浪动物救助站 · 预计1-2个工作日反馈',
  2,
  '林小暖',
  '138****6210',
  '自有住房',
  '新手初次养宠',
  TRUE,
  '朝九晚六居家办公较多，每天早晚都可以带豆包散步，希望能给它一个温暖稳定的家。',
  '已全屋封窗',
  '800 - 1500 元',
  '家人可协助照看',
  '本周六 14:00',
  '2026-12-01'
),
(
  'app-naitang',
  'user-default',
  'naitang',
  '奶糖',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0',
  '英短金渐层 · 8个月 · 女孩',
  '林小姐个人救助 · 已预约周日见面',
  'interview',
  '线下见面',
  '林小姐 · 周日 10:30 线下看望',
  3,
  '林小暖',
  '138****6210',
  '自有住房',
  '新手初次养宠',
  TRUE,
  '非常喜欢温柔安静的小猫，家里已准备好猫爬架和全封闭阳台。',
  '已全屋封窗',
  '500 - 800 元',
  '家人可协助照看',
  '本周日 10:30',
  '2026-11-29'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.appointments (
  id, user_id, title, subtitle, time_badge, status_text, is_confirmed,
  pet_id, pet_name, pet_thumb, shelter_id, location, notes
) VALUES
(
  'apt-1',
  'user-default',
  '暖爪救助站线下见面',
  '与「豆包」互动 · 徐汇区暖爪基地',
  '周六 14:00',
  '已确认',
  TRUE,
  'doubao',
  '豆包',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBji9k3bBPeumar6SLp9xCYM0HsNhnZr1FZtL538HgslIktv7IpRodn4iEVufuePSFfC03KhEs2MRXdC75_gU0Vj9O5KoRCiyYzQ_kD2v3bSD6VKZMKbiH49pmjoSHsfshUlkEC2icuMr17HCHD-ijo_etIL3Ooe50CAUwzWBRF5yfIimsyk09mENN7YtPN5si1odpqZXse-eNX5aivQjT0Y2k0uad9HzibvX_CJSw',
  'nuanzhua',
  '徐汇区暖爪公益基地 2 号楼互动区',
  '请携带本人身份证件提前 10 分钟到场，基地备有免费消毒鞋套与宠物零食。'
),
(
  'apt-2',
  'user-default',
  '林小姐家看望奶糖',
  '与「奶糖」见面 · 提前10分钟联系',
  '周日 10:30',
  '待出发',
  FALSE,
  'naitang',
  '奶糖',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0',
  'lin',
  '徐汇区安福路 188 弄 3 号',
  '奶糖上午精神最好，到楼下后微信或站内私信联系林小姐即可。'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.conversations (
  id, user_id, shelter_id, title, verified, tag, tag_variant,
  avatar_warm, avatar_nature, is_system, last_message, time_label,
  unread_count, search_keywords, pet_id
) VALUES
(
  'conv-user-default-nuanzhua',
  'user-default',
  'nuanzhua',
  '暖爪流浪动物救助站',
  TRUE,
  NULL,
  NULL,
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDG9jooaeTjcOY0SzbGl4mLj9ncg3JZkzBqXAwUkN-LrY20ZstCH7ctMan6YfJaWItzljnaWwD-bn7KswW_SVJHWPflNOBQi7oDQyPgnaenDx9VUk5ld6TUmAJAhmYT_xEtpsXxocl4dWGNT9YzSVUFlXVqUDg_u8tShk-MzMM5YwB5X5Kt5oGSCLFMBiNuawoOdDQ8WEl-XtgiDFKlJ11LmJDk1gJmHPqjAJA52IU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBsp9YnWPaTynLy6lOPGfZVG-QK2wV41MewnPwd27nFu0Y3QaLuYCkulSD3pB_gsRAmupl8jmFQzmgBhF6ljzGNfaXMfj0H73fZGm4dmaeZ3xUZl1n_gMJbf8QiJuXWAJRjtzxZo6uTTKALyWzAFkludPGT0iXeZoW0Ie1uxYiMUUq7gSfpgpcBZj7RmQonLtXokC6XDpoq4KuTU3RdLclQ_GPjURnWtdWIEhRIjdA',
  FALSE,
  '豆包这周六下午有空，方便来看它吗？',
  '10:24',
  1,
  '暖爪流浪动物救助站 豆包',
  'doubao'
),
(
  'conv-user-default-lin',
  'user-default',
  'lin',
  '林小姐',
  FALSE,
  '个人救助',
  'personal',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA8I04wTAff6nzI03MaDmnkAI_NKbAUbU8Ui45dxiiXgHpY6I1XPxPl7BUFks0XBicj-xS-DaR2lPRWTXqYvOfjA7L6VOs2qg2lw8UMKh4kGSrugHLmSJvZM3QH-0EkzRN1tcMC0UbvgVec6o9VOqXcwemKh4yV7_ZliY0-_qtbnQGWlABxpOQ9WK-h-jYQ2EVxiYjhwV2UHR57shT3lXDQR1HXBa-nh0tTWzfK5yE',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFXQTH1tpBH-P6eF18Rw4UC8RaF_7r17PIsfGp9kM6LMh4Dzagvq2PYzzlOshGbcuDZmh5laEFlMBh5AKTgSKVT1gYrtbKmgTUIFedBZ6muihDKA_qBFVxGp53eWy-Rv9hJAdggmYGMDQSaQSF9nDPDPQD9bKtU37Ggu6ZqfPYc5Onr5MFwTAySnoZ5IUrMLOqcQeEvYKT-O8PWM4zxcXAlXZQfTqD2Qii679LUY',
  FALSE,
  '奶糖刚做完体检，指标都很健康~',
  '昨天',
  0,
  '林小姐 个人救助 奶糖',
  'naitang'
),
(
  'conv-user-default-system',
  'user-default',
  'system',
  '领养小助手',
  FALSE,
  '系统通知',
  'system',
  NULL,
  NULL,
  TRUE,
  '您的领养申请已进入初审阶段',
  '周三',
  0,
  '领养小助手 系统通知 初审 豆包',
  'doubao'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.messages (id, conversation_id, sender, text, timestamp) VALUES
  ('m1', 'conv-user-default-nuanzhua', 'me', '你好，我刚提交了豆包的领养申请，很喜欢它温和亲人的性格！', '09:50'),
  ('m2', 'conv-user-default-nuanzhua', 'them', '您好！我们已经收到您的领养问卷啦，看到您居家办公时间比较充裕，非常适合陪伴豆包。', '10:12'),
  ('m3', 'conv-user-default-nuanzhua', 'them', '豆包这周六下午有空，方便来看它吗？', '10:24'),
  ('m4', 'conv-user-default-lin', 'me', '林小姐您好，想问下奶糖平时吃什么牌子的猫粮呀？', '昨天 16:20'),
  ('m5', 'conv-user-default-lin', 'them', '它目前吃冻干双拼幼猫粮，肠胃适应得很好。奶糖刚做完体检，指标都很健康~', '昨天 18:05'),
  ('m6', 'conv-user-default-system', 'system', '您提交的「豆包」领养申请表已成功送达暖爪流浪动物救助站。', '周三 14:00'),
  ('m7', 'conv-user-default-system', 'system', '您的领养申请已进入初审阶段，预计 1-2 个工作日内完成反馈，请留意消息提醒。', '周三 14:15')
ON CONFLICT (id) DO NOTHING;
