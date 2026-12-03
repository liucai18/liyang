export const DEFAULT_USER_ID = 'user-default';
export const DEFAULT_USER_PHONE = '13800136210';

export const DISTRICT_OPTIONS = [
  '徐汇区',
  '静安区',
  '长宁区',
  '黄浦区',
  '浦东新区',
];

export const DEFAULT_AVATARS = {
  avatarWarm:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC5hcz7CinuL2c4b-YnW2KRKcfUwRq9_Bz0fdnwYAjV0ySaUIWAJVoArvaMkvauy2Y-R10beZE3R5_29b6lR1L3jPY0bykNaiQICiN4pX5FiaPUttbKl2v7quLtaP7yhVcv7BPJW6zk8b0l87C1410X8qGP46up5vbsZhdN2UhzhM7P8Z5Tvau1Q-euZHBU4VOaA80OO36RikINnQ1FrXuLOLbq5cEk43yxu5Zz2wk',
  avatarNature:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBkJsLksmCLo2XBoZZV0waEgTnyttHhzY7dL_pFHhJlOVs5cSWcjYSxr0osfd9VChtEhevXSdG1jIBYdciyNL3w4WwRcDZE-SgTJYgXn6DmbMJIdGCl0P1dgxR1KWs-Ruw4ISxCijXkqASeHEeazd5E1f_uifirH1GGvHF2C1HfFwVtE3F-R81XDfKAUj-xE6qm-6gFrGdEvXKnscTZx8rBmQ50hrK6tkeuMrRWu8s',
  headerAvatarWarm:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlDpZyXXAl3cymiXvpgr9GvjGKENMZnBbmciaMhVB9V-MDTAnvNP1mUltY1_NM8JPAwRGzOKKCWD1BkfHWlVUZmMbktmhLpp0HGbk9g6oVeoGhYeVifl2HxIc9JJDbBgF8a3Y-378lNXjeu1eyJJdD2_msPDZvV4k0ELldCWlP4l7KtxQ24U3HDctJWza1pmZ7LpGpWsZDRW35NPyTazWGMo1OA23Ev6M7-OLGXw',
  headerAvatarNature:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDl09iRkoNqma46P4d_bSgsveLgfO9pR43FkajFmalNUCtOUmyG4osDo0zXuD1TVzDT2o9OKnctdLJZpaXp6MCipYRhtxQ3tKLPnqWIfXFIOlMvJxwWvZa3yYSLB5ZGXELv0AxFDn2VsMSd4sXKEwen9Ajf0o_v_5rE0q3oKVU3iEPY0MBhIiyutv3pskPpcDjY7P8kn1fCu-AAn0hOvoeJmLKpin0JVmh-b5o23Pc',
};

export const SEED_USER = {
  id: DEFAULT_USER_ID,
  phone: DEFAULT_USER_PHONE,
  email: 'example@mail.com',
  name: '林小暖',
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

export const SEED_SHELTERS = [
  {
    id: 'nuanzhua',
    name: '暖爪流浪动物救助站',
    verified: true,
    badge_text: '已认证救助机构 · 回复率 98%',
    reply_rate_text: '通常 15 分钟内回复',
    avatar_warm:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIR03A4S9ntJYumr-09iMIqvV9tU7a1vxpJpKULSHBwxsZ-i43eYO2S7msNTLfOrUWohuvtOVrV0ubXkNuwRioLqjUt6mXUWHTbekbxp9AVjyMuaFbHpcS5ttxNyx58vyfcJJSAqgK7VWSxhsPP36inPA-6wpwiMwDQRm-XHO0IMt44NHYEiM4enlrhn1QR9sM7--5WoocVZbRuYYkPVYHscR2wtg8FwwWC0VDb54',
    avatar_nature:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsp9YnWPaTynLy6lOPGfZVG-QK2wV41MewnPwd27nFu0Y3QaLuYCkulSD3pB_gsRAmupl8jmFQzmgBhF6ljzGNfaXMfj0H73fZGm4dmaeZ3xUZl1n_gMJbf8QiJuXWAJRjtzxZo6uTTKALyWzAFkludPGT0iXeZoW0Ie1uxYiMUUq7gSfpgpcBZj7RmQonLtXokC6XDpoq4KuTU3RdLclQ_GPjURnWtdWIEhRIjdA',
    address: '上海徐汇区 · 暖爪公益基地 2 号楼',
  },
  {
    id: 'lin',
    name: '林小姐',
    verified: false,
    badge_text: '个人救助 · 回复率 95%',
    reply_rate_text: '活跃于今天',
    avatar_warm:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8I04wTAff6nzI03MaDmnkAI_NKbAUbU8Ui45dxiiXgHpY6I1XPxPl7BUFks0XBicj-xS-DaR2lPRWTXqYvOfjA7L6VOs2qg2lw8UMKh4kGSrugHLmSJvZM3QH-0EkzRN1tcMC0UbvgVec6o9VOqXcwemKh4yV7_ZliY0-_qtbnQGWlABxpOQ9WK-h-jYQ2EVxiYjhwV2UHR57shT3lXDQR1HXBa-nh0tTWzfK5yE',
    avatar_nature:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFXQTH1tpBH-P6eF18Rw4UC8RaF_7r17PIsfGp9kM6LMh4Dzagvq2PYzzlOshGbcuDZmh5laEFlMBh5AKTgSKVT1gYrtbKmgTUIFedBZ6muihDKA_qBFVxGp53eWy-Rv9hJAdggmYGMDQSaQSF9nDPDPQD9bKtU37Ggu6ZqfPYc5Onr5MFwTAySnoZ5IUrMLOqcQeEvYKT-O8PWM4zxcXAlXZQfTqD2Qii679LUY',
    address: '上海徐汇区 · 安福路社区领养点',
  },
];

export const SEED_PETS = [
  {
    id: 'doubao',
    name: '豆包',
    species: 'dog',
    breed: '柯基犬 / 金毛混血',
    gender: 'male',
    age: '8个月',
    distance: '1.2km',
    city_district: '上海 · 徐汇区',
    tags: ['粘人', '已绝育', '已疫苗'],
    health_vaccinated: true,
    health_neutered: true,
    health_dewormed: true,
    story:
      '豆包是个爱笑的小太阳，今年刚满8个月。刚来到救助站时有点怕生，但只要给它一个软软的毛绒玩具，它就会立刻摇着尾巴靠过来。它性格温顺亲人，喜欢在午后晒着太阳打盹，也已经学会了定点上厕所和基础的“坐下”口令，正在期待一个永远温暖的家。',
    cover_image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdrZMSoOxkTwLwtoA19WcgdoxRUwrsfCfkbL44DU_r4V6p3ShEAgUJSwEKCA4cg_PqQ9SNV-4q58Y9LFIsEovgUVKfJENF5nY3zsp2lupuJP6v94PQb8LWlEXZOIjRYpf5ejQAGURipwQIUP7BepHKlJ4UQcfr1WQfRKYIXa92sbxKHIiZ34ZBBbxRD1h7Tw6AlNbi5cXF1XyqXaqvj93YRzPuc_fojeH9Yl_zCL8',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1aRLAfb1VFN3Z_y-6Pbb29FF_JxMjywhiAF45WeQPCj0XIbx6kcMwH1h7vISMjHJO0nVz23N5mPeWxXGauGOMAJRSnbQmVnslJzpU4Rkkv77xvaIVF1uTRlGSAbowupxqp_-BuAinztJbdjXt_s25h-8lABubzR0XqonrABpdrXkyxDh6VKjgcPvD3f6yoy_ZgZPXQXVNnJFuArX8Nfjs_5R3WVbMGg4goWb3l4M',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBytETISTf2Z29OJMY1EEqrs-YpEN7cmxeQ8JqyNlUetutSCtkIol8hD4_2N2o4n9cJpLyU5Ak8wsOKtbAPHkxmyWZl8CLSii5D33jh44gGUSk88D3q-gihNzHsj_vnZyM6VSto2PXZFcKny9wgVB9IzdfhDHIfvfprjmnmtFhNrXofTMT9eWX0SZ3IQafhcO4r4y0R1WfE9jIB9WNbJk6kmD01edoTkXmaLdM6d4I',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDrRuSJj7b3c5jH_aZif8nOqNdhRlDGjxYBTARAIS8SNMjX-7ggQJzDhgZa4T4MPfGehbhIeH3zp0uX6SR9EuWlNkgTfGlUUT9fiw58Go-lJM9IJBf7hlDz30A7jrWRMzQ_VSWacpS68ANSZovagh1MqSvaccZfnZxx1dCyDs9KgJIEt13gx7XE2vuhD56T-mWd_C23wg7PL8JU26lnU_Tnl3-OWhECE3MoDbsk1rM',
    ],
    shelter_id: 'nuanzhua',
    featured_in_application: true,
    status: 'available',
  },
  {
    id: 'naitang',
    name: '奶糖',
    species: 'cat',
    breed: '英短金渐层',
    gender: 'female',
    age: '8个月',
    distance: '1.8km',
    city_district: '上海 · 徐汇区',
    tags: ['亲人', '爱撒娇', '已疫苗'],
    health_vaccinated: true,
    health_neutered: false,
    health_dewormed: true,
    story:
      '奶糖是一只软萌的金渐层小姑娘，声音像奶糕一样甜。最喜欢窝在阳光下的亚麻抱枕上踩奶呼噜，不怕生人，看到逗猫棒会立刻变成小跳跳虎。刚完成全身基础体检，各项指标都很健康，适合新手铲屎官。',
    cover_image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXEi5ZNGtRwnG0U8k2bQqE9LwDbcgAXsVA5Xsk4evE17rlZm2if68ZOP3d2lV9aYaL5j4CKLD_kXuM1C6NXbJfgJrRix8v8MZqUfHxDC8ihQwVNQzHdUEL6QhkE6sDXtHc-M2pd30EycAoxCf-4YEKKa7SMo2zP7XKA697JlanMMe0sgaivbK5T4UGC2g4eX3wN6oKYLeWfIkKU6RL69kE-stZf_AZ-QMusJNW5CI',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXEi5ZNGtRwnG0U8k2bQqE9LwDbcgAXsVA5Xsk4evE17rlZm2if68ZOP3d2lV9aYaL5j4CKLD_kXuM1C6NXbJfgJrRix8v8MZqUfHxDC8ihQwVNQzHdUEL6QhkE6sDXtHc-M2pd30EycAoxCf-4YEKKa7SMo2zP7XKA697JlanMMe0sgaivbK5T4UGC2g4eX3wN6oKYLeWfIkKU6RL69kE-stZf_AZ-QMusJNW5CI',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0',
    ],
    shelter_id: 'lin',
    featured_in_application: false,
    status: 'available',
  },
  {
    id: 'oreo',
    name: '奥利奥',
    species: 'cat',
    breed: '奶牛猫',
    gender: 'male',
    age: '2岁',
    distance: '2.4km',
    city_district: '上海 · 静安区',
    tags: ['活泼', '干饭王', '已绝育'],
    health_vaccinated: true,
    health_neutered: true,
    health_dewormed: true,
    story:
      '奥利奥是一只穿着小西装的聪明奶牛猫，精力充沛又极其通人性。每天都会在门口迎接志愿者回家，吃猫粮从不挑食，会自己用饮水机喝水，也和救助站的其他小猫相处融洽。',
    cover_image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJWrlNzfqrNtf92KyseVwSXZ1FhMXlLkW3rU4bQCNvh9230fPs20VcuZSGNxyZWMywPxl9KQLjiKqIgxUdpqtoEdI9IMjf4ToBXi6no9jUm5AY2u3wOj0NZ8RpsoQIO0Vlw_-j0lecrq8ie_K3PXKNFn4s8svQIcYlJ-b0uFJAa7DzbGlQ6U-xxU_kEQQfX_9zdqYUT35bnWepcb3CqF-SvhPavk2MATqRS2n6Jfs',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJWrlNzfqrNtf92KyseVwSXZ1FhMXlLkW3rU4bQCNvh9230fPs20VcuZSGNxyZWMywPxl9KQLjiKqIgxUdpqtoEdI9IMjf4ToBXi6no9jUm5AY2u3wOj0NZ8RpsoQIO0Vlw_-j0lecrq8ie_K3PXKNFn4s8svQIcYlJ-b0uFJAa7DzbGlQ6U-xxU_kEQQfX_9zdqYUT35bnWepcb3CqF-SvhPavk2MATqRS2n6Jfs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAq4lIY78wGBNjcxKul93g2otWJx2vCd2q1DKcRH3OwUyERG-fX777qNBlH7vrN_X6CdeEItCqk2EqOD4Mrxn81qBnYw9CnH1jxSPwp22YVVH3ayvSu0QNeeh2efSzpUSGR5e7_-aQ1A3mi5vUFlvao3OfC91L-yHXycBqkUlTlPw3myCQiNarYTh7f68mX-mA9_JcBX05yhkmZxwdyvrN9vMOwF7S1u1Aq3ynAJ3Y',
    ],
    shelter_id: 'nuanzhua',
    featured_in_application: false,
    status: 'available',
  },
  {
    id: 'nuomi',
    name: '糯米',
    species: 'small',
    breed: '垂耳兔',
    gender: 'female',
    age: '6个月',
    distance: '3.1km',
    city_district: '上海 · 长宁区',
    tags: ['安静', '温顺', '爱吃草'],
    health_vaccinated: true,
    health_neutered: false,
    health_dewormed: true,
    story:
      '糯米是一只奶油白色的荷兰垂耳兔，性格安静温顺，喜欢被轻轻抚摸额头。每天最开心的事就是吃提摩西草和在软垫上打盹，已习惯使用兔子厕所，非常适合安静的居家环境。',
    cover_image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCL4xqe0ojBXHrTt7wQhzyWbRObi2pRgaD00kMVczRMsg7L13yakt6bAMKExrB4-CgNXdOx2Xid_oZ-ndlS8_TE8tTm-lO0p8VcYS1_qkVpp26G6F94Q3vegkeIR3Kgeuue1-H0T1yYJBjr_vUfSKz1Z_fL2MqsO3jhHX25lmF21oAae3PGB4sh5uNZEQq8hAdYf_a6DOWnHfzmYQ0OsvjKVHwHqL_c5lf_nkh374A',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCL4xqe0ojBXHrTt7wQhzyWbRObi2pRgaD00kMVczRMsg7L13yakt6bAMKExrB4-CgNXdOx2Xid_oZ-ndlS8_TE8tTm-lO0p8VcYS1_qkVpp26G6F94Q3vegkeIR3Kgeuue1-H0T1yYJBjr_vUfSKz1Z_fL2MqsO3jhHX25lmF21oAae3PGB4sh5uNZEQq8hAdYf_a6DOWnHfzmYQ0OsvjKVHwHqL_c5lf_nkh374A',
    ],
    shelter_id: 'lin',
    featured_in_application: false,
    status: 'available',
  },
];

export const SEED_FAVORITES = [
  { user_id: DEFAULT_USER_ID, pet_id: 'doubao' },
  { user_id: DEFAULT_USER_ID, pet_id: 'naitang' },
];

export const SEED_APPLICATIONS = [
  {
    id: 'app-doubao',
    user_id: DEFAULT_USER_ID,
    pet_id: 'doubao',
    pet_name: '豆包',
    pet_thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAqK468PFBGHY6h7fbrL6ug11fL7w45PFwDbeMl4n9v0vr65kcCZlm1caEHZrWPfC_ljtTAQ4kdDYA2_4hdV8CrYyxOy_ixevzGNL6vKuH24_28M2jWMNLepyQruVuwfzOuWtHuA9aGb7uRiobIwCbtNBmg8_g4ynUz2oVk8H_VfO-tBr49P-kgs2XOcQ8OlpXjYilYcx6Kqv_ovyGWGrndQtx84TIlkraO5t-PDng',
    pet_breed_age: '金毛寻回犬 · 8个月 · 男孩',
    shelter_name: '暖爪流浪动物救助站 · 预计1-2个工作日反馈',
    status: 'pending',
    status_label: '机构初审中',
    estimate_text: '暖爪流浪动物救助站 · 预计1-2个工作日反馈',
    current_step: 2,
    applicant_name: '林小暖',
    applicant_phone: '138****6210',
    housing_type: '自有住房',
    experience: '新手初次养宠',
    family_consent: true,
    daily_routine:
      '朝九晚六居家办公较多，每天早晚都可以带豆包散步，希望能给它一个温暖稳定的家。',
    balcony_safe: '已全屋封窗',
    monthly_budget: '800 - 1500 元',
    emergency_plan: '家人可协助照看',
    visit_slot: '本周六 14:00',
    submitted_at: '2026-12-01',
  },
  {
    id: 'app-naitang',
    user_id: DEFAULT_USER_ID,
    pet_id: 'naitang',
    pet_name: '奶糖',
    pet_thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0',
    pet_breed_age: '英短金渐层 · 8个月 · 女孩',
    shelter_name: '林小姐个人救助 · 已预约周日见面',
    status: 'interview',
    status_label: '线下见面',
    estimate_text: '林小姐 · 周日 10:30 线下看望',
    current_step: 3,
    applicant_name: '林小暖',
    applicant_phone: '138****6210',
    housing_type: '自有住房',
    experience: '新手初次养宠',
    family_consent: true,
    daily_routine: '非常喜欢温柔安静的小猫，家里已准备好猫爬架和全封闭阳台。',
    balcony_safe: '已全屋封窗',
    monthly_budget: '500 - 800 元',
    emergency_plan: '家人可协助照看',
    visit_slot: '本周日 10:30',
    submitted_at: '2026-11-29',
  },
];

export const SEED_APPOINTMENTS = [
  {
    id: 'apt-1',
    user_id: DEFAULT_USER_ID,
    title: '暖爪救助站线下见面',
    subtitle: '与「豆包」互动 · 徐汇区暖爪基地',
    time_badge: '周六 14:00',
    status_text: '已确认',
    is_confirmed: true,
    pet_id: 'doubao',
    pet_name: '豆包',
    pet_thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBji9k3bBPeumar6SLp9xCYM0HsNhnZr1FZtL538HgslIktv7IpRodn4iEVufuePSFfC03KhEs2MRXdC75_gU0Vj9O5KoRCiyYzQ_kD2v3bSD6VKZMKbiH49pmjoSHsfshUlkEC2icuMr17HCHD-ijo_etIL3Ooe50CAUwzWBRF5yfIimsyk09mENN7YtPN5si1odpqZXse-eNX5aivQjT0Y2k0uad9HzibvX_CJSw',
    shelter_id: 'nuanzhua',
    location: '徐汇区暖爪公益基地 2 号楼互动区',
    notes: '请携带本人身份证件提前 10 分钟到场，基地备有免费消毒鞋套与宠物零食。',
  },
  {
    id: 'apt-2',
    user_id: DEFAULT_USER_ID,
    title: '林小姐家看望奶糖',
    subtitle: '与「奶糖」见面 · 提前10分钟联系',
    time_badge: '周日 10:30',
    status_text: '待出发',
    is_confirmed: false,
    pet_id: 'naitang',
    pet_name: '奶糖',
    pet_thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV_43IwCbfC2M2Z5C-vSUZiU8ogt69iy3mMdUIHfsthVucMUrm8SH5QG0to3dyX_hHLyc4Bin8aaRqHIhyOoa4RuThGrEXmxpnkGU2Rdouq5DkqTT6MY5rsF4QZWhq262jX8zN-vxmeoVYqutp8rJ-hkwid9xIiDkyCSHL7lH0CQC8XQMRzhIes9FqhOLDwFbew0WDZydsH1VZyP1hBhfrkIxjIN7m90d5aZTtsw0',
    shelter_id: 'lin',
    location: '徐汇区安福路 188 弄 3 号',
    notes: '奶糖上午精神最好，到楼下后微信或站内私信联系林小姐即可。',
  },
];

export const SEED_CONVERSATIONS = [
  {
    id: 'conv-user-default-nuanzhua',
    user_id: DEFAULT_USER_ID,
    shelter_id: 'nuanzhua',
    title: '暖爪流浪动物救助站',
    verified: true,
    tag: null,
    tag_variant: null,
    avatar_warm:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDG9jooaeTjcOY0SzbGl4mLj9ncg3JZkzBqXAwUkN-LrY20ZstCH7ctMan6YfJaWItzljnaWwD-bn7KswW_SVJHWPflNOBQi7oDQyPgnaenDx9VUk5ld6TUmAJAhmYT_xEtpsXxocl4dWGNT9YzSVUFlXVqUDg_u8tShk-MzMM5YwB5X5Kt5oGSCLFMBiNuawoOdDQ8WEl-XtgiDFKlJ11LmJDk1gJmHPqjAJA52IU',
    avatar_nature:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsp9YnWPaTynLy6lOPGfZVG-QK2wV41MewnPwd27nFu0Y3QaLuYCkulSD3pB_gsRAmupl8jmFQzmgBhF6ljzGNfaXMfj0H73fZGm4dmaeZ3xUZl1n_gMJbf8QiJuXWAJRjtzxZo6uTTKALyWzAFkludPGT0iXeZoW0Ie1uxYiMUUq7gSfpgpcBZj7RmQonLtXokC6XDpoq4KuTU3RdLclQ_GPjURnWtdWIEhRIjdA',
    is_system: false,
    last_message: '豆包这周六下午有空，方便来看它吗？',
    time_label: '10:24',
    unread_count: 1,
    search_keywords: '暖爪流浪动物救助站 豆包',
    pet_id: 'doubao',
  },
  {
    id: 'conv-user-default-lin',
    user_id: DEFAULT_USER_ID,
    shelter_id: 'lin',
    title: '林小姐',
    verified: false,
    tag: '个人救助',
    tag_variant: 'personal',
    avatar_warm:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8I04wTAff6nzI03MaDmnkAI_NKbAUbU8Ui45dxiiXgHpY6I1XPxPl7BUFks0XBicj-xS-DaR2lPRWTXqYvOfjA7L6VOs2qg2lw8UMKh4kGSrugHLmSJvZM3QH-0EkzRN1tcMC0UbvgVec6o9VOqXcwemKh4yV7_ZliY0-_qtbnQGWlABxpOQ9WK-h-jYQ2EVxiYjhwV2UHR57shT3lXDQR1HXBa-nh0tTWzfK5yE',
    avatar_nature:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFXQTH1tpBH-P6eF18Rw4UC8RaF_7r17PIsfGp9kM6LMh4Dzagvq2PYzzlOshGbcuDZmh5laEFlMBh5AKTgSKVT1gYrtbKmgTUIFedBZ6muihDKA_qBFVxGp53eWy-Rv9hJAdggmYGMDQSaQSF9nDPDPQD9bKtU37Ggu6ZqfPYc5Onr5MFwTAySnoZ5IUrMLOqcQeEvYKT-O8PWM4zxcXAlXZQfTqD2Qii679LUY',
    is_system: false,
    last_message: '奶糖刚做完体检，指标都很健康~',
    time_label: '昨天',
    unread_count: 0,
    search_keywords: '林小姐 个人救助 奶糖',
    pet_id: 'naitang',
  },
  {
    id: 'conv-user-default-system',
    user_id: DEFAULT_USER_ID,
    shelter_id: 'system',
    title: '领养小助手',
    verified: false,
    tag: '系统通知',
    tag_variant: 'system',
    avatar_warm: null,
    avatar_nature: null,
    is_system: true,
    last_message: '您的领养申请已进入初审阶段',
    time_label: '周三',
    unread_count: 0,
    search_keywords: '领养小助手 系统通知 初审 豆包',
    pet_id: 'doubao',
  },
];

export const SEED_MESSAGES = [
  {
    id: 'm1',
    conversation_id: 'conv-user-default-nuanzhua',
    sender: 'me',
    text: '你好，我刚提交了豆包的领养申请，很喜欢它温和亲人的性格！',
    timestamp: '09:50',
  },
  {
    id: 'm2',
    conversation_id: 'conv-user-default-nuanzhua',
    sender: 'them',
    text: '您好！我们已经收到您的领养问卷啦，看到您居家办公时间比较充裕，非常适合陪伴豆包。',
    timestamp: '10:12',
  },
  {
    id: 'm3',
    conversation_id: 'conv-user-default-nuanzhua',
    sender: 'them',
    text: '豆包这周六下午有空，方便来看它吗？',
    timestamp: '10:24',
  },
  {
    id: 'm4',
    conversation_id: 'conv-user-default-lin',
    sender: 'me',
    text: '林小姐您好，想问下奶糖平时吃什么牌子的猫粮呀？',
    timestamp: '昨天 16:20',
  },
  {
    id: 'm5',
    conversation_id: 'conv-user-default-lin',
    sender: 'them',
    text: '它目前吃冻干双拼幼猫粮，肠胃适应得很好。奶糖刚做完体检，指标都很健康~',
    timestamp: '昨天 18:05',
  },
  {
    id: 'm6',
    conversation_id: 'conv-user-default-system',
    sender: 'system',
    text: '您提交的「豆包」领养申请表已成功送达暖爪流浪动物救助站。',
    timestamp: '周三 14:00',
  },
  {
    id: 'm7',
    conversation_id: 'conv-user-default-system',
    sender: 'system',
    text: '您的领养申请已进入初审阶段，预计 1-2 个工作日内完成反馈，请留意消息提醒。',
    timestamp: '周三 14:15',
  },
];
