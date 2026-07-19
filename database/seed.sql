USE tsl_db;

-- =====================================================
-- 会員
-- ※ password_hashはテスト用であり、ログインには使用しません
-- =====================================================

INSERT INTO members (
    id,
    email,
    password_hash,
    display_name,
    organization_name,
    role,
    status
) VALUES
(
    1,
    'admin@example.com',
    'DUMMY_NOT_FOR_LOGIN',
    'TSL管理者',
    'Techzeron',
    'administrator',
    'active'
),
(
    2,
    'startup@example.com',
    'DUMMY_NOT_FOR_LOGIN',
    'スタートアップ担当者',
    'スタートアップ株式会社',
    'startup',
    'active'
),
(
    3,
    'showroom@example.com',
    'DUMMY_NOT_FOR_LOGIN',
    'ショールーム担当者',
    'Techzeron名古屋ショールーム',
    'showroom',
    'active'
)
ON DUPLICATE KEY UPDATE
    display_name = VALUES(display_name),
    organization_name = VALUES(organization_name),
    role = VALUES(role),
    status = VALUES(status);

-- =====================================================
-- ショールーム
-- =====================================================

INSERT INTO showrooms (
    id,
    name,
    prefecture,
    city,
    address,
    description,
    capacity,
    facilities,
    image_url,
    status
) VALUES
(
    1,
    'Techzeron名古屋ショールーム',
    '愛知県',
    '名古屋市',
    '愛知県名古屋市中区1-1-1',
    '住宅設備とスタートアップ製品を体験できるショールームです。',
    50,
    JSON_ARRAY('Wi-Fi', '電源', '展示台', 'モニター'),
    NULL,
    'available'
),
(
    2,
    'Techzeron東京ショールーム',
    '東京都',
    '新宿区',
    '東京都新宿区1-1-1',
    '最新の暮らしとテクノロジーを体験できるショールームです。',
    80,
    JSON_ARRAY('Wi-Fi', '電源', '展示台', '会議室'),
    NULL,
    'available'
)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    prefecture = VALUES(prefecture),
    city = VALUES(city),
    address = VALUES(address),
    description = VALUES(description),
    capacity = VALUES(capacity),
    facilities = VALUES(facilities),
    status = VALUES(status);

-- =====================================================
-- 展示申請
-- =====================================================

INSERT INTO exhibition_applications (
    id,
    applicant_member_id,
    showroom_id,
    product_name,
    product_description,
    exhibition_purpose,
    requested_start_date,
    requested_end_date,
    required_space,
    setup_requirements,
    status,
    reviewed_by_member_id,
    reviewed_at,
    review_comment
) VALUES
(
    1,
    2,
    1,
    'AIスマートミラー',
    '生活者の健康状態や予定を表示するスマートミラーです。',
    '来場者の反応と利用意向を検証するため。',
    '2026-08-01',
    '2026-08-31',
    '幅2メートル程度',
    '電源とWi-Fiが必要です。',
    'approved',
    1,
    CURRENT_TIMESTAMP,
    'MVP検証用として承認しました。'
)
ON DUPLICATE KEY UPDATE
    product_name = VALUES(product_name),
    product_description = VALUES(product_description),
    exhibition_purpose = VALUES(exhibition_purpose),
    status = VALUES(status),
    review_comment = VALUES(review_comment);

-- =====================================================
-- 展示スケジュール
-- =====================================================

INSERT INTO exhibition_schedules (
    id,
    application_id,
    start_date,
    end_date,
    setup_datetime,
    removal_datetime,
    display_location,
    status,
    notes
) VALUES
(
    1,
    1,
    '2026-08-01',
    '2026-08-31',
    '2026-07-31 10:00:00',
    '2026-09-01 10:00:00',
    '1階メイン展示スペース',
    'scheduled',
    'MVP動作確認用のテストスケジュール'
)
ON DUPLICATE KEY UPDATE
    start_date = VALUES(start_date),
    end_date = VALUES(end_date),
    display_location = VALUES(display_location),
    status = VALUES(status),
    notes = VALUES(notes);