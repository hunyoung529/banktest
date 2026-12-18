/** 계좌 타입 */
export type AccountType = "입출금" | "예적금" | "대출";

export interface Account {
  id: string;
  name: string;
  number: string;
  balance: number;
  bank: string;
  type: AccountType;
  baseBalance?: number;
}

export interface Transaction {
  id: string;
  date: string;
  time: string;
  channel: string;
  recipient: string;
  type: "입금" | "출금";
  amount: number;
  memo?: string;
}

function toDateString(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}.${mm}.${dd}`;
}

function buildCheongyakDeposits(): Transaction[] {
  const start = new Date(2022, 2, 25);
  const end = new Date(2026, 0, 25);

  const txs: Transaction[] = [];
  const cursor = new Date(start);

  while (cursor <= end) {
    const idx = txs.length;
    const amount = idx < 4 ? 20000 : 100000;
    const date = toDateString(cursor);
    txs.push({
      id: `4-${date.replaceAll(".", "")}`,
      date,
      time: "09:05:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount,
    });
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return txs.sort((a, b) => b.date.localeCompare(a.date));
}

const ADMIN_UNLOCKED_KEY = "admin_unlocked";
const TX_OVERRIDE_PREFIX = "tx_override_";
const APP_MODE_KEY = "banktest_app_mode";
const RESTRICTED_MODE_KEY = "banktest_restricted_mode";

export type AppMode = "v1" | "restricted";

/** 전체 계좌 목록 - 입출금 3개 + 예적금 1개(청년 주택드림) */
export const ACCOUNTS: Account[] = [
  {
    id: "1",
    name: "저축예금",
    number: "신한 110-409-614904",
    balance: 0,
    bank: "신한",
    type: "입출금",
    baseBalance: 0,
  },
  {
    id: "2",
    name: "다이어트성공",
    number: "신한 110-507-968600",
    balance: 0,
    bank: "신한",
    type: "입출금",
    baseBalance: 0,
  },
  {
    id: "3",
    name: "QV CMA계좌",
    number: "NH투자증권 20701504066",
    balance: 0,
    bank: "NH투자증권",
    type: "입출금",
    baseBalance: 0,
  },
  {
    id: "7",
    name: "입출금통장",
    number: "카카오뱅크 3333-26798-2552",
    balance: 0,
    bank: "카카오뱅크",
    type: "입출금",
    baseBalance: 0,
  },
  {
    id: "4",
    name: "청년 주택드림 청약통장(근로소득자용)",
    number: "신한 223-108-233062",
    balance: 5380000,
    bank: "신한",
    type: "예적금",
  },
  {
    id: "5",
    name: "개인형 IRP",
    number: "신한 223-120-345679",
    balance: 1500000,
    bank: "신한",
    type: "예적금",
  },
  {
    id: "6",
    name: "청년도약계좌",
    number: "신한 223-121-987654",
    balance: 10500000,
    bank: "신한",
    type: "예적금",
  },
];

export const UNRESTRICTED_TRANSACTIONS_ACCOUNT_1: Transaction[] = [
  { id: 'unres-1-20261218-133358', date: '2026.12.18', time: '13:33:58', channel: '체크카드', recipient: '동네축산', type: '출금', amount: 30700 },
  { id: 'unres-1-20261218-132352', date: '2026.12.18', time: '13:23:52', channel: '체크카드', recipient: '(주)아성다이소', type: '출금', amount: 3000 },
  { id: 'unres-1-20261218-125929', date: '2026.12.18', time: '12:59:29', channel: '체크카드', recipient: '삼성편한내과', type: '출금', amount: 109300 },
  { id: 'unres-1-20261218-113909', date: '2026.12.18', time: '11:39:09', channel: '모바일', recipient: '전효빈', type: '입금', amount: 150000 },
  { id: 'unres-1-20261216-145001', date: '2026.12.16', time: '14:50:01', channel: '체크카드', recipient: '아메리칸트레일러', type: '출금', amount: 14500 },
  { id: 'unres-1-20261215-113621', date: '2026.12.15', time: '11:36:21', channel: '모바일', recipient: '한국주택공사', type: '출금', amount: 212380 },
  { id: 'unres-1-20261215-113611', date: '2026.12.15', time: '11:36:11', channel: '모바일', recipient: 'SKT', type: '출금', amount: 78000 },
  { id: 'unres-1-20261215-113554', date: '2026.12.15', time: '11:35:54', channel: '모바일', recipient: 'DB손보', type: '출금', amount: 110350 },
  { id: 'unres-1-20261215-113421', date: '2026.12.15', time: '11:34:21', channel: '모바일', recipient: '라힘컴퍼니', type: '출금', amount: 340000 },
  { id: 'unres-1-20261215-113352', date: '2026.12.15', time: '11:33:52', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261215-113127', date: '2026.12.15', time: '11:31:27', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261215-113111', date: '2026.12.15', time: '11:31:11', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: 'unres-1-20261215-073511', date: '2026.12.15', time: '07:35:11', channel: '타행모바일뱅킹', recipient: '(주)탑앤스카우트', type: '입금', amount: 2230580 },
  { id: 'unres-1-20261212-221111', date: '2026.12.12', time: '22:11:11', channel: '체크카드', recipient: '더지엘에너지', type: '출금', amount: 50000 },
  { id: 'unres-1-20261204-161511', date: '2026.12.04', time: '16:15:11', channel: '체크카드', recipient: '우리주차장', type: '출금', amount: 1000 },
  { id: 'unres-1-20261204-092011', date: '2026.12.04', time: '09:20:11', channel: '체크카드', recipient: '카페 화곡동', type: '출금', amount: 6000 },
  { id: 'unres-1-20261202-153558', date: '2026.12.02', time: '15:35:58', channel: 'PB 타행이체', recipient: 'Seo DongYe', type: '입금', amount: 95688000 },
  { id: 'unres-1-20261202-100939', date: '2026.12.02', time: '10:09:39', channel: '모바일', recipient: '전효빈', type: '출금', amount: 70000000 },
  { id: 'unres-1-20261201-160505', date: '2026.12.01', time: '16:05:05', channel: '펌뱅킹 이체', recipient: '잇존어패럴', type: '출금', amount: 55300 },
  { id: 'unres-1-20261201-160101', date: '2026.12.01', time: '16:01:01', channel: '모바일', recipient: '전효빈', type: '입금', amount: 55500 },
  { id: 'unres-1-20261128-203621', date: '2026.11.28', time: '20:36:21', channel: '체크카드', recipient: '수봉이네', type: '출금', amount: 12000 },
  { id: 'unres-1-20261126-180859', date: '2026.11.26', time: '18:08:59', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261126-180840', date: '2026.11.26', time: '18:08:40', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261126-180101', date: '2026.11.26', time: '18:01:01', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20261125-192333', date: '2026.11.25', time: '19:23:33', channel: '모바일', recipient: '배달의민족', type: '출금', amount: 24500 },
  { id: 'unres-1-20261125-120311', date: '2026.11.25', time: '12:03:11', channel: '타행모바일뱅킹', recipient: '마켓컬리', type: '입금', amount: 112350 },
  { id: 'unres-1-20261125-012541', date: '2026.11.25', time: '01:25:41', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261125-012523', date: '2026.11.25', time: '01:25:23', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261125-012503', date: '2026.11.25', time: '01:25:03', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261125-012414', date: '2026.11.25', time: '01:24:14', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261125-012347', date: '2026.11.25', time: '01:23:47', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
  { id: 'unres-1-20261125-010609', date: '2026.11.25', time: '01:06:09', channel: '모바일', recipient: '전효빈', type: '입금', amount: 150000 },
  { id: 'unres-1-20261124-203711', date: '2026.11.24', time: '20:37:11', channel: '체크카드', recipient: '백남옥달인손만두', type: '출금', amount: 12000 },
  { id: 'unres-1-20261124-203611', date: '2026.11.24', time: '20:36:11', channel: '체크카드', recipient: '연백딸기모찌', type: '출금', amount: 14100 },
  { id: 'unres-1-20261124-122001', date: '2026.11.24', time: '12:20:01', channel: '모바일', recipient: '전효빈', type: '입금', amount: 50000 },
  { id: 'unres-1-20261124-081312', date: '2026.11.24', time: '08:13:12', channel: '체크카드', recipient: '한국건강관리협회', type: '출금', amount: 18900 },
  { id: 'unres-1-20261122-143218', date: '2026.11.22', time: '14:32:18', channel: '체크카드', recipient: '투썸플레이스 강서화곡신월점', type: '출금', amount: 12200 },
  { id: 'unres-1-20261122-020922', date: '2026.11.22', time: '02:09:22', channel: '체크카드', recipient: '철길부산집신도림푸르지오점', type: '출금', amount: 68000 },
  { id: 'unres-1-20261121-113621', date: '2026.11.21', time: '11:36:21', channel: '모바일', recipient: '한국주택공사', type: '출금', amount: 212380 },
  { id: 'unres-1-20261121-113611', date: '2026.11.21', time: '11:36:11', channel: '모바일', recipient: 'SKT', type: '출금', amount: 78000 },
  { id: 'unres-1-20261121-113554', date: '2026.11.21', time: '11:35:54', channel: '모바일', recipient: 'DB손보', type: '출금', amount: 110350 },
  { id: 'unres-1-20261121-113421', date: '2026.11.21', time: '11:34:21', channel: '모바일', recipient: '라힘컴퍼니', type: '출금', amount: 340000 },
  { id: 'unres-1-20261121-113352', date: '2026.11.21', time: '11:33:52', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261121-113127', date: '2026.11.21', time: '11:31:27', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261121-113111', date: '2026.11.21', time: '11:31:11', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: 'unres-1-20261120-144309', date: '2026.11.20', time: '14:43:09', channel: '모바일', recipient: '전효빈', type: '출금', amount: 50000 },
  { id: 'unres-1-20261119-224103', date: '2026.11.19', time: '22:41:03', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20261119-183022', date: '2026.11.19', time: '18:30:22', channel: '모바일', recipient: '서동필', type: '입금', amount: 1600000 },
  { id: 'unres-1-20261119-123325', date: '2026.11.19', time: '12:33:25', channel: '체크카드', recipient: '무적의돈까스', type: '출금', amount: 14500 },
  { id: 'unres-1-20261118-113544', date: '2026.11.18', time: '11:35:44', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 111350 },
  { id: 'unres-1-20261118-102110', date: '2026.11.18', time: '10:21:10', channel: '모바일', recipient: '전효빈', type: '출금', amount: 200000 },
  { id: 'unres-1-20261118-101055', date: '2026.11.18', time: '10:10:55', channel: '모바일', recipient: 'Agoda', type: '입금', amount: 437300 },
  { id: 'unres-1-20261118-095512', date: '2026.11.18', time: '09:55:12', channel: '체크카드', recipient: '카페 화곡동', type: '출금', amount: 3000 },
  { id: 'unres-1-20261116-190829', date: '2026.11.16', time: '19:08:29', channel: '체크카드', recipient: '카페화곡동', type: '출금', amount: 6000 },
  { id: 'unres-1-20261116-123327', date: '2026.11.16', time: '12:33:27', channel: '모바일', recipient: '서동필', type: '출금', amount: 1600000 },
  { id: 'unres-1-20261112-190321', date: '2026.11.12', time: '19:03:21', channel: '체크카드', recipient: '화곡종로약국', type: '출금', amount: 34000 },
  { id: 'unres-1-20261112-114609', date: '2026.11.12', time: '11:46:09', channel: '모바일', recipient: '전효빈', type: '출금', amount: 400000 },
  { id: 'unres-1-20261111-215111', date: '2026.11.11', time: '21:51:11', channel: '체크카드', recipient: '한국맥도날드', type: '출금', amount: 14800 },
  { id: 'unres-1-20261111-214055', date: '2026.11.11', time: '21:40:55', channel: '체크카드', recipient: '이케이에너지', type: '출금', amount: 30000 },
  { id: 'unres-1-20261111-204512', date: '2026.11.11', time: '20:45:12', channel: '모바일', recipient: '전효빈', type: '출금', amount: 50000 },
  { id: 'unres-1-20261111-103921', date: '2026.11.11', time: '10:39:21', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20261111-103838', date: '2026.11.11', time: '10:38:38', channel: '모바일', recipient: '전효빈', type: '출금', amount: 1200000 },
  { id: 'unres-1-20261111-103321', date: '2026.11.11', time: '10:33:21', channel: '펌뱅킹 이체', recipient: 'Wechat Pay', type: '입금', amount: 400000 },
  { id: 'unres-1-20261111-101233', date: '2026.11.11', time: '10:12:33', channel: '펌뱅킹 이체', recipient: '알리페이(주)', type: '입금', amount: 950000 },
  { id: 'unres-1-20261111-073511', date: '2026.11.11', time: '07:35:11', channel: '타행모바일뱅킹', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
  { id: 'unres-1-20261109-143011', date: '2026.11.09', time: '14:30:11', channel: '체크카드', recipient: '프린트카페', type: '출금', amount: 1100 },
  { id: 'unres-1-20261106-210306', date: '2026.11.06', time: '21:03:06', channel: '오픈뱅킹 이체', recipient: '알리페이(주)', type: '출금', amount: 950000 },
  { id: 'unres-1-20261105-185521', date: '2026.11.05', time: '18:55:21', channel: '펌뱅킹 이체', recipient: 'Wechat Pay', type: '출금', amount: 400000 },
  { id: 'unres-1-20261103-181133', date: '2026.11.03', time: '18:11:33', channel: '펌뱅킹 이체', recipient: '마이리얼트립', type: '출금', amount: 26600 },
  { id: 'unres-1-20261101-221834', date: '2026.11.01', time: '22:18:34', channel: '모바일', recipient: '전효빈', type: '출금', amount: 200000 },
  { id: 'unres-1-20261101-201437', date: '2026.11.01', time: '20:14:37', channel: '모바일', recipient: '이준안', type: '입금', amount: 200000 },
  { id: 'unres-1-20261031-141013', date: '2026.10.31', time: '14:10:13', channel: '체크카드', recipient: '하나은행365', type: '출금', amount: 100000 },
  { id: 'unres-1-20261030-202711', date: '2026.10.30', time: '20:27:11', channel: '모바일', recipient: '전효빈', type: '입금', amount: 800000 },
  { id: 'unres-1-20261029-150512', date: '2026.10.29', time: '15:05:12', channel: '체크카드', recipient: '인천e음', type: '출금', amount: 1200 },
  { id: 'unres-1-20261028-125322', date: '2026.10.28', time: '12:53:22', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 111350 },
  { id: 'unres-1-20261027-221634', date: '2026.10.27', time: '22:16:34', channel: '모바일', recipient: '현대해상', type: '출금', amount: 223170 },
  { id: 'unres-1-20261027-221311', date: '2026.10.27', time: '22:13:11', channel: '모바일', recipient: '전효빈', type: '입금', amount: 200000 },
  { id: 'unres-1-20261026-124118', date: '2026.10.26', time: '12:41:18', channel: '체크카드', recipient: '전주한식뷔페', type: '출금', amount: 9000 },
  { id: 'unres-1-20261025-170034', date: '2026.10.25', time: '17:00:34', channel: '모바일', recipient: '정훈영', type: '입금', amount: 450000 },
  { id: 'unres-1-20261023-180133', date: '2026.10.23', time: '18:01:33', channel: '펌뱅킹 이체', recipient: 'DB손보', type: '출금', amount: 119300 },
  { id: 'unres-1-20261023-123519', date: '2026.10.23', time: '12:35:19', channel: '체크카드', recipient: '무적의돈까스', type: '출금', amount: 13000 },
  { id: 'unres-1-20261020-222011', date: '2026.10.20', time: '22:20:11', channel: '체크카드', recipient: 'HD현대오일뱅크', type: '출금', amount: 100000 },
  { id: 'unres-1-20261019-201849', date: '2026.10.19', time: '20:18:49', channel: '체크카드', recipient: '강서제일큰약국', type: '출금', amount: 9000 },
  { id: 'unres-1-20261018-191627', date: '2026.10.18', time: '19:16:27', channel: '체크카드', recipient: '롯데마트 양천신월점', type: '출금', amount: 9990 },
  { id: 'unres-1-20261018-191120', date: '2026.10.18', time: '19:11:20', channel: '체크카드', recipient: '바이엘약국', type: '출금', amount: 9000 },
  { id: 'unres-1-20261018-061054', date: '2026.10.18', time: '06:10:54', channel: '모바일', recipient: '전효빈', type: '입금', amount: 100000 },
  { id: 'unres-1-20261017-192054', date: '2026.10.17', time: '19:20:54', channel: '체크카드', recipient: '세븐일레븐 발산본점', type: '출금', amount: 2400 },
  { id: 'unres-1-20261017-164432', date: '2026.10.17', time: '16:44:32', channel: '모바일', recipient: '놀유니버스_항공', type: '출금', amount: 479350 },
  { id: 'unres-1-20261017-163913', date: '2026.10.17', time: '16:39:13', channel: '모바일', recipient: '전효빈', type: '입금', amount: 500000 },
  { id: 'unres-1-20261014-204532', date: '2026.10.14', time: '20:45:32', channel: '모바일', recipient: '전효빈', type: '출금', amount: 800000 },
  { id: 'unres-1-20261014-203533', date: '2026.10.14', time: '20:35:33', channel: '모바일', recipient: '이준안', type: '입금', amount: 800000 },
  { id: 'unres-1-20261014-201818', date: '2026.10.14', time: '20:18:18', channel: '체크카드', recipient: '서울믿음치과의원', type: '출금', amount: 150000 },
  { id: 'unres-1-20261014-175553', date: '2026.10.14', time: '17:55:53', channel: '모바일', recipient: '정훈영', type: '입금', amount: 150000 },
  { id: 'unres-1-20261014-142840', date: '2026.10.14', time: '14:28:40', channel: '모바일', recipient: '전효빈', type: '출금', amount: 280000 },
  { id: 'unres-1-20261014-123334', date: '2026.10.14', time: '12:33:34', channel: '체크카드', recipient: '무적의돈까스', type: '출금', amount: 12000 },
  { id: 'unres-1-20261014-121315', date: '2026.10.14', time: '12:13:15', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 293200 },
  { id: 'unres-1-20261012-191928', date: '2026.10.12', time: '19:19:28', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
  { id: 'unres-1-20261012-184103', date: '2026.10.12', time: '18:41:03', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
  { id: 'unres-1-20261012-183915', date: '2026.10.12', time: '18:39:15', channel: 'FB자동', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
  { id: 'unres-1-20261012-181852', date: '2026.10.12', time: '18:18:52', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
  { id: 'unres-1-20261012-180301', date: '2026.10.12', time: '18:03:01', channel: '자동이체', recipient: 'DB손보', type: '출금', amount: 121000 },
  { id: 'unres-1-20261012-134605', date: '2026.10.12', time: '13:46:05', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: 'unres-1-20261012-120114', date: '2026.10.12', time: '12:01:14', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261012-113522', date: '2026.10.12', time: '11:35:22', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20261012-091248', date: '2026.10.12', time: '09:12:48', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
  { id: 'unres-1-20261011-105833', date: '2026.10.11', time: '10:58:33', channel: '체크카드', recipient: '에이바헤어 화곡역점', type: '출금', amount: 40000 },
  { id: 'unres-1-20260920-104322', date: '2026.09.20', time: '10:43:22', channel: '모바일', recipient: '정필곤', type: '출금', amount: 500000 },
  { id: 'unres-1-20260920-104037', date: '2026.09.20', time: '10:40:37', channel: '모바일', recipient: '전효빈', type: '입금', amount: 500000 },
  { id: 'unres-1-20260918-201717', date: '2026.09.18', time: '20:17:17', channel: '체크카드', recipient: '하나은행 365', type: '출금', amount: 300000 },
  { id: 'unres-1-20260918-201518', date: '2026.09.18', time: '20:15:18', channel: '모바일', recipient: '전효빈', type: '입금', amount: 300000 },
  { id: 'unres-1-20260918-131511', date: '2026.09.18', time: '13:15:11', channel: '모바일', recipient: '서경애', type: '출금', amount: 600000 },
  { id: 'unres-1-20260917-210524', date: '2026.09.17', time: '21:05:24', channel: '체크카드', recipient: '전설의치킨', type: '출금', amount: 42000 },
  { id: 'unres-1-20260917-210052', date: '2026.09.17', time: '21:00:52', channel: '체크카드', recipient: 'Gs편의점 화곡행복', type: '출금', amount: 23700 },
  { id: 'unres-1-20260917-115712', date: '2026.09.17', time: '11:57:12', channel: '체크카드', recipient: '현대오일뱅크', type: '출금', amount: 50000 },
  { id: 'unres-1-20260916-233117', date: '2026.09.16', time: '23:31:17', channel: '모바일', recipient: '전효빈', type: '입금', amount: 100000 },
  { id: 'unres-1-20260916-233115', date: '2026.09.16', time: '23:31:15', channel: '모바일', recipient: '전효빈', type: '입금', amount: 650000 },
  { id: 'unres-1-20260916-123321', date: '2026.09.16', time: '12:33:21', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20260916-121130', date: '2026.09.16', time: '12:11:30', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 110380 },
  { id: 'unres-1-20260915-204211', date: '2026.09.15', time: '20:42:11', channel: '체크카드', recipient: '헤어유', type: '출금', amount: 35000 },
  { id: 'unres-1-20260914-124828', date: '2026.09.14', time: '12:48:28', channel: '체크카드', recipient: '우정사업본부', type: '출금', amount: 4000 },
  { id: 'unres-1-20260913-114446', date: '2026.09.13', time: '11:44:46', channel: '체크카드', recipient: '카페화곡동', type: '출금', amount: 3000 },
  { id: 'unres-1-20260910-190844', date: '2026.09.10', time: '19:08:44', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
  { id: 'unres-1-20260910-183012', date: '2026.09.10', time: '18:30:12', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
  { id: 'unres-1-20260910-182933', date: '2026.09.10', time: '18:29:33', channel: 'FB자동', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
  { id: 'unres-1-20260910-180830', date: '2026.09.10', time: '18:08:30', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
  { id: 'unres-1-20260910-133510', date: '2026.09.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: 'unres-1-20260910-115030', date: '2026.09.10', time: '11:50:30', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20260910-112545', date: '2026.09.10', time: '11:25:45', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20260910-090235', date: '2026.09.10', time: '09:02:35', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
  { id: 'unres-1-20260905-123210', date: '2026.09.05', time: '12:32:10', channel: '체크카드', recipient: '유턴주유소', type: '출금', amount: 50000 },
  { id: 'unres-1-20260902-173920', date: '2026.09.02', time: '17:39:20', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20260902-123544-1', date: '2026.09.02', time: '12:35:44', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 110300 },
  { id: 'unres-1-20260902-123544-2', date: '2026.09.02', time: '12:35:44', channel: '체크카드', recipient: '고향한식뷔페', type: '출금', amount: 8000 },
  { id: 'unres-1-20260823-174935', date: '2026.08.23', time: '17:49:35', channel: '체크카드', recipient: '지에스25 마곡타워점', type: '출금', amount: 1300 },
  { id: 'unres-1-20260823-174900', date: '2026.08.23', time: '17:49:00', channel: '체크카드', recipient: '카카오T일반택시(법인)_4', type: '출금', amount: 8200 },
  { id: 'unres-1-20260823-172732', date: '2026.08.23', time: '17:27:32', channel: '체크카드', recipient: '카카오T택시_가승인', type: '입금', amount: 7400 },
  { id: 'unres-1-20260823-172722', date: '2026.08.23', time: '17:27:22', channel: '체크카드', recipient: '카카오T택시_가승인', type: '출금', amount: 7400 },
  { id: 'unres-1-20260821-215958', date: '2026.08.21', time: '21:59:58', channel: 'ATM출금', recipient: 'ATM현금', type: '출금', amount: 200000 },
  { id: 'unres-1-20260821-192535', date: '2026.08.21', time: '19:25:35', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20260821-192211', date: '2026.08.21', time: '19:22:11', channel: '모바일', recipient: '이송현', type: '입금', amount: 400000 },
  { id: 'unres-1-20260818-195635', date: '2026.08.18', time: '19:56:35', channel: '체크카드', recipient: '다시,유희', type: '출금', amount: 35000 },
  { id: 'unres-1-20260817-230405', date: '2026.08.17', time: '23:04:05', channel: '체크카드', recipient: '지에스25 신월대로점', type: '출금', amount: 2500 },
  { id: 'unres-1-20260817-220205', date: '2026.08.17', time: '22:02:05', channel: '체크카드', recipient: '지에스25 신월대로점', type: '출금', amount: 15100 },
  { id: 'unres-1-20260817-190101', date: '2026.08.17', time: '19:01:01', channel: '체크카드', recipient: '롯데마트김포공항', type: '출금', amount: 65320 },
  { id: 'unres-1-20260814-220101', date: '2026.08.14', time: '22:01:01', channel: '체크카드', recipient: '매송휴게소 주유소', type: '출금', amount: 50000 },
  { id: 'unres-1-20260814-191012', date: '2026.08.14', time: '19:10:12', channel: 'ATM출금', recipient: 'ATM현금', type: '출금', amount: 100000 },
  { id: 'unres-1-20260813-170201', date: '2026.08.13', time: '17:02:01', channel: '체크카드', recipient: '블레스드플라워마켓', type: '출금', amount: 10000 },
  { id: 'unres-1-20260812-201715', date: '2026.08.12', time: '20:17:15', channel: '체크카드', recipient: '이마트 메트로신월점', type: '출금', amount: 27550 },
  { id: 'unres-1-20260810-175820', date: '2026.08.10', time: '17:58:20', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
  { id: 'unres-1-20260810-175751', date: '2026.08.10', time: '17:57:51', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
  { id: 'unres-1-20260810-175022', date: '2026.08.10', time: '17:50:22', channel: 'FB자동', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
  { id: 'unres-1-20260810-174535', date: '2026.08.10', time: '17:45:35', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
  { id: 'unres-1-20260810-171535', date: '2026.08.10', time: '17:15:35', channel: 'FB자동', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
  { id: 'unres-1-20260810-131826', date: '2026.08.10', time: '13:18:26', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: 'unres-1-20260810-131700', date: '2026.08.10', time: '13:17:00', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20260810-131611', date: '2026.08.10', time: '13:16:11', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: 'unres-1-20260810-131544', date: '2026.08.10', time: '13:15:44', channel: '모바일', recipient: '안만수', type: '출금', amount: 20000 },
  { id: 'unres-1-20260810-114805', date: '2026.08.10', time: '11:48:05', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
  { id: 'unres-1-20260801-191111', date: '2026.08.01', time: '19:11:11', channel: '체크카드', recipient: '365약국', type: '출금', amount: 372000 },
  { id: 'unres-1-20260801-073312', date: '2026.08.01', time: '07:33:12', channel: '체크카드', recipient: '한국건강관리협회', type: '출금', amount: 430000 },
  { id: 'unres-1-20260801-053335', date: '2026.08.01', time: '05:33:35', channel: '모바일', recipient: '전효빈', type: '입금', amount: 400000 },
  { id: 'unres-1-20260731-162333', date: '2026.07.31', time: '16:23:33', channel: '모바일', recipient: '현대해상 정영상', type: '출금', amount: 278000 },
  { id: 'unres-1-20260731-120355', date: '2026.07.31', time: '12:03:55', channel: '모바일', recipient: '전효빈', type: '입금', amount: 300000 },
  { id: 'unres-1-20260729-185740', date: '2026.07.29', time: '18:57:40', channel: '모바일', recipient: '전효빈', type: '출금', amount: 31819 },
  { id: 'unres-1-20260718-042756', date: '2026.07.18', time: '04:27:56', channel: '모바일', recipient: '전효빈', type: '입금', amount: 50000 },
  { id: 'unres-1-20260718-040512', date: '2026.07.18', time: '04:05:12', channel: '모바일', recipient: '카카오T', type: '출금', amount: 72000 },
  { id: 'unres-1-20260715-125205', date: '2026.07.15', time: '12:52:05', channel: '모바일', recipient: '전효빈', type: '출금', amount: 10000000 },
  { id: 'unres-1-20260715-124433', date: '2026.07.15', time: '12:44:33', channel: '모바일', recipient: '이준안', type: '입금', amount: 10000000 },
  { id: 'unres-1-20260714-193533', date: '2026.07.14', time: '19:35:33', channel: '모바일', recipient: '카페 화곡동', type: '출금', amount: 8000 },
  { id: 'unres-1-20260714-185434', date: '2026.07.14', time: '18:54:34', channel: '체크카드', recipient: '하이 페이스트리', type: '출금', amount: 12400 },
  { id: 'unres-1-20260713-215803', date: '2026.07.13', time: '21:58:03', channel: '체크카드', recipient: '유연 필라테스', type: '출금', amount: 480000 },
  { id: 'unres-1-20260713-192011', date: '2026.07.13', time: '19:20:11', channel: '체크카드', recipient: '프레디 버거', type: '출금', amount: 11000 },
  { id: 'unres-1-20260713-190611', date: '2026.07.13', time: '19:06:11', channel: '모바일', recipient: '전효빈', type: '입금', amount: 200000 },
  { id: 'unres-1-20260712-191905', date: '2026.07.12', time: '19:19:05', channel: '모바일', recipient: '카페 화곡동', type: '출금', amount: 5000 },
  { id: 'unres-1-20260712-191316', date: '2026.07.12', time: '19:13:16', channel: '체크카드', recipient: '카페 화곡동', type: '출금', amount: 10000 },
  { id: 'unres-1-20260712-173633', date: '2026.07.12', time: '17:36:33', channel: '체크카드', recipient: '블레스드플라워마켓', type: '출금', amount: 11000 },
];

export const COMMON_PREVIOUS_TRANSACTIONS_1: Transaction[] = [
  { id: '1-20260712-121115', date: '2026.07.12', time: '12:11:15', channel: '체크카드', recipient: '총각칼국수', type: '출금', amount: 7000 },
  { id: '1-20260711-190510', date: '2026.07.11', time: '19:05:10', channel: '체크카드', recipient: '천서리막국수', type: '출금', amount: 12000 },
  { id: '1-20260711-151510', date: '2026.07.11', time: '15:15:10', channel: 'FB자동', recipient: '서울가스', type: '출금', amount: 11860 },
  { id: '1-20260711-141012', date: '2026.07.11', time: '14:10:12', channel: '체크카드', recipient: '빅픽처인터렉티브', type: '출금', amount: 10000 },
  { id: '1-20260711-082515', date: '2026.07.11', time: '08:25:15', channel: '체크카드', recipient: '어정스파랜드', type: '출금', amount: 13000 },
  { id: '1-20260710-203512', date: '2026.07.10', time: '20:35:12', channel: '체크카드', recipient: '사과당 마곡점', type: '출금', amount: 20600 },
  { id: '1-20260710-201522', date: '2026.07.10', time: '20:15:22', channel: '체크카드', recipient: '버거킹화곡역점', type: '출금', amount: 10700 },
  { id: '1-20260710-175820', date: '2026.07.10', time: '17:58:20', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
  { id: '1-20260710-175022', date: '2026.07.10', time: '17:50:22', channel: 'FB자동', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
  { id: '1-20260710-174535', date: '2026.07.10', time: '17:45:35', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
  { id: '1-20260710-171535', date: '2026.07.10', time: '17:15:35', channel: 'FB자동', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
  { id: '1-20260710-131826', date: '2026.07.10', time: '13:18:26', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
  { id: '1-20260710-131700', date: '2026.07.10', time: '13:17:00', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: '1-20260710-131611', date: '2026.07.10', time: '13:16:11', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
  { id: '1-20260710-131544', date: '2026.07.10', time: '13:15:44', channel: '모바일', recipient: '안만수', type: '출금', amount: 20000 },
  { id: '1-20260710-125051', date: '2026.07.10', time: '12:50:51', channel: '모바일', recipient: '전효빈', type: '출금', amount: 200000 },
  { id: '1-20260710-114805', date: '2026.07.10', time: '11:48:05', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
  { id: '1-20260709-125404', date: '2026.07.09', time: '12:54:04', channel: '모바일', recipient: '기흥구청(정영상)', type: '출금', amount: 46480 },
  { id: '1-20260709-125132', date: '2026.07.09', time: '12:51:32', channel: '모바일', recipient: '기흥구청(정영상)', type: '출금', amount: 156720 },
  { id: '1-20260709-125055', date: '2026.07.09', time: '12:50:55', channel: '모바일', recipient: '기흥구청(정영상)', type: '출금', amount: 271510 },
  { id: '1-20260709-124456', date: '2026.07.09', time: '12:44:56', channel: '모바일', recipient: '전효빈', type: '출금', amount: 300000 },
  { id: '1-20260709-113700', date: '2026.07.09', time: '11:37:00', channel: 'CD입금', recipient: 'DB손보', type: '입금', amount: 319829 },
  { id: '1-20260707-183635', date: '2026.07.07', time: '18:36:35', channel: '체크카드', recipient: '화곡기쁨약국', type: '출금', amount: 5000 },
    { id: '1-20260707-183402', date: '2026.07.07', time: '18:34:02', channel: '체크카드', recipient: '서울리더스안과', type: '출금', amount: 10700 },
    { id: '1-20260707-080533', date: '2026.07.07', time: '08:05:33', channel: '체크카드', recipient: '한국건강관리협회', type: '출금', amount: 27000 },
    { id: '1-20260706-190355', date: '2026.07.06', time: '19:03:55', channel: '체크카드', recipient: '카페화곡동', type: '출금', amount: 6000 },
    { id: '1-20260706-133612', date: '2026.07.06', time: '13:36:12', channel: '체크카드', recipient: '우정사업본부', type: '출금', amount: 8220 },
    { id: '1-20260705-231500', date: '2026.07.05', time: '23:15:00', channel: '체크카드', recipient: '워시테리아신월동점', type: '출금', amount: 10000 },
    { id: '1-20260704-101103', date: '2026.07.04', time: '10:11:03', channel: '모바일', recipient: '김미영', type: '입금', amount: 2100000 },
    { id: '1-20260703-142315', date: '2026.07.03', time: '14:23:15', channel: '체크카드', recipient: 'SK주유소 평택휴게소', type: '출금', amount: 70000 },
    { id: '1-20260702-103512', date: '2026.07.02', time: '10:35:12', channel: '체크카드', recipient: 'CU 경기광주휴게소점', type: '출금', amount: 8800 },
    { id: '1-20260701-141156', date: '2026.07.01', time: '14:11:56', channel: '체크카드', recipient: '남산돈까스 평택휴게소', type: '출금', amount: 13000 },
    { id: '1-20260701-132135', date: '2026.07.01', time: '13:21:35', channel: '체크카드', recipient: '써브웨이 기흥구청점', type: '출금', amount: 12900 },
    { id: '1-20260701-110647', date: '2026.07.01', time: '11:06:47', channel: '모바일', recipient: '전효빈', type: '출금', amount: 600000 },
    { id: '1-20260701-110501', date: '2026.07.01', time: '11:05:01', channel: '모바일', recipient: '신한은행 목동점', type: '입금', amount: 642000 },
    { id: '1-20260630-133835-1', date: '2026.06.30', time: '13:38:35', channel: '모바일', recipient: '최연순', type: '출금', amount: 56000 },
    { id: '1-20260630-133835-2', date: '2026.06.30', time: '13:38:35', channel: '체크카드', recipient: '태산방앗간', type: '출금', amount: 50000 },
    { id: '1-20260628-221315', date: '2026.06.28', time: '22:13:15', channel: '체크카드', recipient: 'HD오일뱅크 금촌점', type: '출금', amount: 120000 },
    { id: '1-20260628-160255', date: '2026.06.28', time: '16:02:55', channel: '모바일', recipient: '전효빈', type: '출금', amount: 600000 },
    { id: '1-20260628-155822', date: '2026.06.28', time: '15:58:22', channel: '모바일', recipient: '우리이사', type: '입금', amount: 632000 },
    { id: '1-20260628-103538', date: '2026.06.28', time: '10:35:38', channel: '모바일', recipient: '이태중', type: '출금', amount: 1500000 },
    { id: '1-20260625-195035', date: '2026.06.25', time: '19:50:35', channel: '모바일', recipient: '이성옥', type: '입금', amount: 1650000 },
    { id: '1-20260619-140922', date: '2026.06.19', time: '14:09:22', channel: '모바일', recipient: '전효빈', type: '출금', amount: 540000 },
    { id: '1-20260619-132957-1', date: '2026.06.19', time: '13:29:57', channel: '체크카드', recipient: '이스타항공(주)', type: '입금', amount: 133800 },
    { id: '1-20260619-132957-2', date: '2026.06.19', time: '13:29:57', channel: '체크카드', recipient: '이스타항공(주)', type: '입금', amount: 133800 },
    { id: '1-20260619-123422', date: '2026.06.19', time: '12:34:22', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 10800 },
    { id: '1-20260618-123155', date: '2026.06.18', time: '12:31:55', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 9600 },
    { id: '1-20260618-094022', date: '2026.06.18', time: '09:40:22', channel: '모바일', recipient: '정필곤', type: '출금', amount: 20000 },
    { id: '1-20260617-123811', date: '2026.06.17', time: '12:38:11', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 8900 },
    { id: '1-20260617-102751', date: '2026.06.17', time: '10:27:51', channel: '모바일', recipient: '전효빈', type: '출금', amount: 5000000 },
    { id: '1-20260617-094857', date: '2026.06.17', time: '09:48:57', channel: '펌뱅킹 이체', recipient: '한국주택공사', type: '입금', amount: 5000000 },
    { id: '1-20260616-123540', date: '2026.06.16', time: '12:35:40', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 10200 },
    { id: '1-20260615-183000', date: '2026.06.15', time: '18:30:00', channel: '모바일', recipient: '이용익', type: '출금', amount: 1600000 },
    { id: '1-20260615-162713', date: '2026.06.15', time: '16:27:13', channel: '모바일', recipient: '안만수', type: '출금', amount: 20000 },
    { id: '1-20260615-123215', date: '2026.06.15', time: '12:32:15', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 9300 },
    { id: '1-20260615-104331', date: '2026.06.15', time: '10:43:31', channel: '체크카드', recipient: '놀유니버스_항공권_', type: '출금', amount: 30000 },
    { id: '1-20260612-150933', date: '2026.06.12', time: '15:09:33', channel: '모바일', recipient: '법무법인신결', type: '출금', amount: 1200000 },
    { id: '1-20260612-150317', date: '2026.06.12', time: '15:03:17', channel: '모바일', recipient: '김동규', type: '출금', amount: 5250000 },
    { id: '1-20260612-124055', date: '2026.06.12', time: '12:40:55', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 9100 },
    { id: '1-20260611-123703', date: '2026.06.11', time: '12:37:03', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 10500 },
    { id: '1-20260610-223628', date: '2026.06.10', time: '22:36:28', channel: '모바일', recipient: '전효빈', type: '출금', amount: 500000 },
    { id: '1-20260610-175022', date: '2026.06.10', time: '17:50:22', channel: 'FB자동', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
    { id: '1-20260610-174535', date: '2026.06.10', time: '17:45:35', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
    { id: '1-20260610-151535', date: '2026.06.10', time: '15:15:35', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
    { id: '1-20260610-133510', date: '2026.06.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260610-133022', date: '2026.06.10', time: '13:30:22', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260610-132815', date: '2026.06.10', time: '13:28:15', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260610-125540', date: '2026.06.10', time: '12:55:40', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260610-124219', date: '2026.06.10', time: '12:42:19', channel: '체크카드', recipient: '세븐일레븐 거평타운점', type: '출금', amount: 8900 },
    { id: '1-20260610-121018', date: '2026.06.10', time: '12:10:18', channel: '국세', recipient: '양천세무서', type: '입금', amount: 80360 },
    { id: '1-20260610-113502', date: '2026.06.10', time: '11:35:02', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2530580 },
    { id: '1-20260610-110520', date: '2026.06.10', time: '11:05:20', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
    { id: '1-20260609-123548', date: '2026.06.09', time: '12:35:48', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 7300 },
    { id: '1-20260608-124437', date: '2026.06.08', time: '12:44:37', channel: '체크카드', recipient: '세븐일레븐 거평타운점', type: '출금', amount: 10200 },
    { id: '1-20260606-103201', date: '2026.06.06', time: '10:32:01', channel: '타행인터넷뱅킹', recipient: '정영상', type: '입금', amount: 300000 },
    { id: '1-20260606-092425', date: '2026.06.06', time: '09:24:25', channel: '체크카드', recipient: '에어서울주식회사_B', type: '입금', amount: 133100 },
    { id: '1-20260606-092420', date: '2026.06.06', time: '09:24:20', channel: '체크카드', recipient: '에어서울주식회사_B', type: '입금', amount: 133100 },
    { id: '1-20260605-123905', date: '2026.06.05', time: '12:39:05', channel: '체크카드', recipient: '세븐일레븐 거평타운점', type: '출금', amount: 9800 },
    { id: '1-20260604-124122', date: '2026.06.04', time: '12:41:22', channel: '체크카드', recipient: '세븐일레븐 역삼행복점', type: '출금', amount: 7900 },
    { id: '1-20260603-153225', date: '2026.06.03', time: '15:32:25', channel: '체크카드', recipient: '놀유니버스_항공권_', type: '출금', amount: 30000 },
    { id: '1-20260602-123614', date: '2026.06.02', time: '12:36:14', channel: '체크카드', recipient: '세븐일레븐 거평타운점', type: '출금', amount: 8400 },
    { id: '1-20260602-083347', date: '2026.06.02', time: '08:33:47', channel: '타행인터넷뱅킹', recipient: '정영상', type: '입금', amount: 6500000 },
    { id: '1-20260601-153201', date: '2026.06.01', time: '15:32:01', channel: '모바일', recipient: '법무법인신결', type: '출금', amount: 1200000 },
    { id: '1-20260531-185459', date: '2026.05.31', time: '18:54:59', channel: '타행인터넷뱅킹', recipient: '정영상', type: '입금', amount: 1500000 },
    { id: '1-20260530-180115', date: '2026.05.30', time: '18:01:15', channel: '모바일', recipient: '김재호', type: '출금', amount: 1000000 },
    { id: '1-20260530-180056', date: '2026.05.30', time: '18:00:56', channel: '모바일', recipient: '김재호', type: '출금', amount: 3000000 },
    { id: '1-20260530-180042', date: '2026.05.30', time: '18:00:42', channel: '모바일', recipient: '김재호', type: '출금', amount: 3000000 },
    { id: '1-20260530-180026', date: '2026.05.30', time: '18:00:26', channel: '모바일', recipient: '김재호', type: '출금', amount: 3000000 },
    { id: '1-20260530-180009', date: '2026.05.30', time: '18:00:09', channel: '모바일', recipient: '전효빈', type: '입금', amount: 10000000 },
    { id: '1-20260530-154100', date: '2026.05.30', time: '15:41:00', channel: '모바일', recipient: '전효빈', type: '출금', amount: 200000 },
    { id: '1-20260530-130804', date: '2026.05.30', time: '13:08:04', channel: '타행인터넷뱅킹', recipient: '정영상', type: '입금', amount: 300000 },
    { id: '1-20260530-095858', date: '2026.05.30', time: '09:58:58', channel: '타행모바일뱅킹', recipient: '전효빈', type: '입금', amount: 100000 },
    { id: '1-20260529-174025', date: '2026.05.29', time: '17:40:25', channel: '체크카드', recipient: '이스타항공(주)', type: '출금', amount: 333200 },
    { id: '1-20260529-174017', date: '2026.05.29', time: '17:40:17', channel: '체크카드', recipient: '에어서울주식회사', type: '출금', amount: 286200 },
    { id: '1-20260529-131611', date: '2026.05.29', time: '13:16:11', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11200 },
    { id: '1-20260528-132203', date: '2026.05.28', time: '13:22:03', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7000 },
    { id: '1-20260525-152959', date: '2026.05.25', time: '15:29:59', channel: '타행모바일뱅킹', recipient: '전효빈', type: '입금', amount: 600000 },
    { id: '1-20260525-131032', date: '2026.05.25', time: '13:10:32', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11200 },
    { id: '1-20260522-231147', date: '2026.05.22', time: '23:11:47', channel: '모바일', recipient: '전효빈', type: '출금', amount: 450000 },
    { id: '1-20260522-185945', date: '2026.05.22', time: '18:59:45', channel: '모바일', recipient: '전진성', type: '출금', amount: 100000 },
    { id: '1-20260522-185552', date: '2026.05.22', time: '18:55:52', channel: '모바일', recipient: '이은자', type: '입금', amount: 100000 },
    { id: '1-20260522-132420', date: '2026.05.22', time: '13:24:20', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9200 },
    { id: '1-20260522-113735', date: '2026.05.22', time: '11:37:35', channel: '모바일', recipient: '전효빈', type: '입금', amount: 50000 },
    { id: '1-20260521-130956', date: '2026.05.21', time: '13:09:56', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9800 },
    { id: '1-20260520-193454', date: '2026.05.20', time: '19:34:54', channel: '모바일', recipient: '정훈영', type: '출금', amount: 570000 },
    { id: '1-20260520-193340', date: '2026.05.20', time: '19:33:40', channel: '타행인터넷뱅킹', recipient: '전효빈', type: '입금', amount: 570000 },
    { id: '1-20260519-132011', date: '2026.05.19', time: '13:20:11', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8400 },
    { id: '1-20260518-132124', date: '2026.05.18', time: '13:21:24', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8000 },
    { id: '1-20260515-132030', date: '2026.05.15', time: '13:20:30', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8700 },
    { id: '1-20260513-132538', date: '2026.05.13', time: '13:25:38', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9800 },
    { id: '1-20260511-125450', date: '2026.05.11', time: '12:54:50', channel: '모바일', recipient: '전효빈', type: '출금', amount: 13000000 },
    { id: '1-20260511-120537', date: '2026.05.11', time: '12:05:37', channel: '모바일', recipient: '주형준', type: '입금', amount: 13000000 },
    { id: '1-20260510-2', date: '2026.05.10', time: '13:50:22', channel: '이체', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
    { id: '1-20260510-5', date: '2026.05.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260510-7', date: '2026.05.10', time: '13:34:10', channel: '오픈뱅킹', recipient: '신한오픈전효빈', type: '출금', amount: 200000 },
    { id: '1-20260510-1', date: '2026.05.10', time: '13:15:05', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
    { id: '1-20260510-8', date: '2026.05.10', time: '12:55:40', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260510-12', date: '2026.05.10', time: '12:12:00', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
    { id: '1-20260510-4', date: '2026.05.10', time: '11:50:30', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260510-3', date: '2026.05.10', time: '11:25:45', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260510-11', date: '2026.05.10', time: '11:05:20', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
    { id: '1-20260510-10', date: '2026.05.10', time: '09:02:35', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
    { id: '1-20260508-130258', date: '2026.05.08', time: '13:02:58', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10400 },
    { id: '1-20260507-132028', date: '2026.05.07', time: '13:20:28', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11600 },
    { id: '1-20260505-131525', date: '2026.05.05', time: '13:15:25', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7100 },
    { id: '1-20260504-133059', date: '2026.05.04', time: '13:30:59', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6600 },
    { id: '1-20260501-132816', date: '2026.05.01', time: '13:28:16', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10600 },
    { id: '1-20260428-131358', date: '2026.04.28', time: '13:13:58', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10200 },
    { id: '1-20260425-153541', date: '2026.04.25', time: '15:35:41', channel: '타행모바일뱅킹', recipient: '전효빈', type: '입금', amount: 40000 },
    { id: '1-20260424-130535', date: '2026.04.24', time: '13:05:35', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11300 },
    { id: '1-20260423-132858', date: '2026.04.23', time: '13:28:58', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9200 },
    { id: '1-20260421-131415', date: '2026.04.21', time: '13:14:15', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11400 },
    { id: '1-20260420-132230', date: '2026.04.20', time: '13:22:30', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10200 },
    { id: '1-20260417-132859', date: '2026.04.17', time: '13:28:59', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7300 },
    { id: '1-20260416-003145', date: '2026.04.16', time: '00:31:45', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
    { id: '1-20260415-130024', date: '2026.04.15', time: '13:00:24', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9900 },
    { id: '1-20260415-110235', date: '2026.04.15', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 110300 },
    { id: '1-20260413-132037', date: '2026.04.13', time: '13:20:37', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11300 },
    { id: '1-20260410-11', date: '2026.04.10', time: '19:08:44', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
    { id: '1-20260410-1', date: '2026.04.10', time: '18:30:12', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
    { id: '1-20260410-2', date: '2026.04.10', time: '18:29:33', channel: '이체', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
    { id: '1-20260410-12', date: '2026.04.10', time: '18:03:00', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
    { id: '1-20260410-3', date: '2026.04.10', time: '18:01:05', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260410-4', date: '2026.04.10', time: '17:58:35', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260410-5', date: '2026.04.10', time: '17:56:01', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260410-161143', date: '2026.04.10', time: '16:11:43', channel: '모바일', recipient: '전효빈', type: '출금', amount: 200000 },
    { id: '1-20260410-10', date: '2026.04.10', time: '15:45:15', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
    { id: '1-20260410-8', date: '2026.04.10', time: '15:37:33', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260410-7', date: '2026.04.10', time: '14:05:46', channel: '오픈뱅킹', recipient: '신한오픈전효빈', type: '출금', amount: 200000 },
    { id: '1-20260410-110235', date: '2026.04.10', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 220600 },
    { id: '1-20260409-130253', date: '2026.04.09', time: '13:02:53', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11200 },
    { id: '1-20260407-130615', date: '2026.04.07', time: '13:06:15', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11300 },
    { id: '1-20260403-132056', date: '2026.04.03', time: '13:20:56', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6800 },
    { id: '1-20260402-131639', date: '2026.04.02', time: '13:16:39', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 12000 },
    { id: '1-20260331-131834', date: '2026.03.31', time: '13:18:34', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10500 },
    { id: '1-20260327-130528', date: '2026.03.27', time: '13:05:28', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9500 },
    { id: '1-20260326-131502', date: '2026.03.26', time: '13:15:02', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7500 },
    { id: '1-20260325-184516', date: '2026.03.25', time: '18:45:16', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
    { id: '1-20260325-110235', date: '2026.03.25', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 110300 },
    { id: '1-20260324-132827', date: '2026.03.24', time: '13:28:27', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11400 },
    { id: '1-20260320-174555', date: '2026.03.20', time: '17:45:55', channel: '모바일', recipient: '김동식', type: '출금', amount: 3000000 },
    { id: '1-20260320-153517', date: '2026.03.20', time: '15:35:17', channel: '모바일', recipient: '정영상', type: '입금', amount: 3000000 },
    { id: '1-20260320-130740', date: '2026.03.20', time: '13:07:40', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6700 },
    { id: '1-20260319-130530', date: '2026.03.19', time: '13:05:30', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6700 },
    { id: '1-20260316-132041', date: '2026.03.16', time: '13:20:41', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11000 },
    { id: '1-20260313-131750', date: '2026.03.13', time: '13:17:50', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11800 },
    { id: '1-20260312-131711', date: '2026.03.12', time: '13:17:11', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7700 },
    { id: '1-20260311-132016', date: '2026.03.11', time: '13:20:16', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10400 },
    { id: '1-20260310-1', date: '2026.03.10', time: '18:30:12', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
    { id: '1-20260310-2', date: '2026.03.10', time: '18:29:33', channel: '이체', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
    { id: '1-20260310-3', date: '2026.03.10', time: '18:01:05', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260310-4', date: '2026.03.10', time: '17:58:35', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260310-5', date: '2026.03.10', time: '17:56:01', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260310-7', date: '2026.03.10', time: '16:57:46', channel: '오픈뱅킹', recipient: '신한오픈전효빈', type: '출금', amount: 250000 },
    { id: '1-20260310-8', date: '2026.03.10', time: '15:37:33', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260310-130021', date: '2026.03.10', time: '13:00:21', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10100 },
    { id: '1-20260310-10', date: '2026.03.10', time: '12:45:15', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
    { id: '1-20260309-130854', date: '2026.03.09', time: '13:08:54', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7500 },
    { id: '1-20260308-1', date: '2026.03.08', time: '18:15:30', channel: 'ATM출금', recipient: 'ATM현금', type: '출금', amount: 300000 },
    { id: '1-20260307-1', date: '2026.03.07', time: '17:29:08', channel: '펌뱅킹출금', recipient: '롯데 G-car', type: '출금', amount: 41940 },
    { id: '1-20260307-2', date: '2026.03.07', time: '15:32:05', channel: 'ATM출금', recipient: 'ATM현금', type: '출금', amount: 100000 },
    { id: '1-20260304-132318', date: '2026.03.04', time: '13:23:18', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8100 },
    { id: '1-20260303-132035', date: '2026.03.03', time: '13:20:35', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9000 },
    { id: '1-20260302-130234', date: '2026.03.02', time: '13:02:34', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11100 },
    { id: '1-20260225-130356', date: '2026.02.25', time: '13:03:56', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11600 },
    { id: '1-20260224-132931', date: '2026.02.24', time: '13:29:31', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10400 },
    { id: '1-20260223-131324', date: '2026.02.23', time: '13:13:24', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10400 },
    { id: '1-20260219-175359', date: '2026.02.19', time: '17:53:59', channel: '모바일', recipient: '윤주오', type: '출금', amount: 7000000 },
    { id: '1-20260219-173522', date: '2026.02.19', time: '17:35:22', channel: '타행인터넷뱅킹', recipient: '정영상', type: '입금', amount: 7000000 },
    { id: '1-20260216-131632', date: '2026.02.16', time: '13:16:32', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7400 },
    { id: '1-20260213-131944', date: '2026.02.13', time: '13:19:44', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9600 },
    { id: '1-20260212-131537', date: '2026.02.12', time: '13:15:37', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7900 },
    { id: '1-20260211-131427', date: '2026.02.11', time: '13:14:27', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7700 },
    { id: '1-20260210-1', date: '2026.02.10', time: '18:30:12', channel: 'FB자동', recipient: '와이제이하우', type: '출금', amount: 44000 },
    { id: '1-20260210-2', date: '2026.02.10', time: '18:29:33', channel: '이체', recipient: '라힘컴퍼니', type: '출금', amount: 296000 },
    { id: '1-20260225-3', date: '2026.02.10', time: '16:39:13', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260225-2', date: '2026.02.10', time: '16:37:22', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260225-1', date: '2026.02.10', time: '16:35:00', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260210-3', date: '2026.02.10', time: '15:37:33', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260210-110235', date: '2026.02.10', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
    { id: '1-2026-02-08-in', date: '2026.02.08', time: '09:32:53', channel: '타행모바일뱅킹', recipient: '전효빈', type: '입금', amount: 2000000 },
    { id: '1-20260206-131449', date: '2026.02.06', time: '13:14:49', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9700 },
    { id: '1-2026-02-05-out', date: '2026.02.05', time: '19:50:35', channel: '모바일', recipient: '정훈영', type: '출금', amount: 10000 },
    { id: '1-20260205-131400', date: '2026.02.05', time: '13:14:00', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6800 },
    { id: '1-20260203-143404', date: '2026.02.03', time: '14:34:04', channel: '오픈뱅킹 이체', recipient: '나이스_쏘카', type: '출금', amount: 103130 },
    { id: '1-20260203-131104', date: '2026.02.03', time: '13:11:04', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7500 },
    { id: '1-20260130-131629', date: '2026.01.30', time: '13:16:29', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8800 },
    { id: '1-20260129-131913', date: '2026.01.29', time: '13:19:13', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8700 },
    { id: '1-20260126-132401', date: '2026.01.26', time: '13:24:01', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11400 },
    { id: '1-20260123-131255', date: '2026.01.23', time: '13:12:55', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8900 },
    { id: '1-20260122-132412', date: '2026.01.22', time: '13:24:12', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10800 },
    { id: '1-20260121-131053', date: '2026.01.21', time: '13:10:53', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10500 },
    { id: '1-20260116-131707', date: '2026.01.16', time: '13:17:07', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8800 },
    { id: '1-20260115-130814', date: '2026.01.15', time: '13:08:14', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 10200 },
    { id: '1-20260114-131659', date: '2026.01.14', time: '13:16:59', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9200 },
    { id: '1-20260113-132209', date: '2026.01.13', time: '13:22:09', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 11800 },
    { id: '1-20260112-131416', date: '2026.01.12', time: '13:14:16', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 7300 },
    { id: '1-20260112-110235', date: '2026.01.12', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '마켓컬리', type: '입금', amount: 110300 },
    { id: '1-20260112-081842', date: '2026.01.12', time: '08:18:42', channel: '모바일', recipient: '전효빈', type: '출금', amount: 100000 },
    { id: '1-20260110-190844', date: '2026.01.10', time: '19:08:44', channel: 'CMS지급', recipient: 'SK인텔릭스요금', type: '출금', amount: 17000 },
    { id: '1-20260110-180300', date: '2026.01.10', time: '18:03:00', channel: '자동이체', recipient: '통신SKB6527845508', type: '출금', amount: 55000 },
    { id: '1-20260110-153733', date: '2026.01.10', time: '15:37:33', channel: '지로', recipient: '한국토지주택공사', type: '출금', amount: 218715 },
    { id: '1-20260110-133510', date: '2026.01.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '출금', amount: 700000 },
    { id: '1-20260110-133022', date: '2026.01.10', time: '13:30:22', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260110-132815', date: '2026.01.10', time: '13:28:15', channel: '모바일', recipient: '정훈영', type: '출금', amount: 100000 },
    { id: '1-20260110-110235', date: '2026.01.10', time: '11:02:35', channel: '펌뱅킹 이체', recipient: '(주)탑앤스카우트', type: '입금', amount: 2030580 },
    { id: '1-20260107-131213', date: '2026.01.07', time: '13:12:13', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 9800 },
    { id: '1-20260106-132918', date: '2026.01.06', time: '13:29:18', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 6800 },
    { id: '1-20260105-131120', date: '2026.01.05', time: '13:11:20', channel: '체크카드', recipient: 'CU역삼 행복점', type: '출금', amount: 8100 },
    { id: '1-20260101-163012', date: '2026.01.01', time: '16:30:12', channel: '모바일', recipient: '전효빈', type: '출금', amount: 250000 },
    { id: '1-20260101-142000', date: '2026.01.01', time: '14:20:00', channel: 'ATM출금', recipient: 'ATM현금', type: '출금', amount: 500000 },
    { id: '1-20251231-183000', date: '2025.12.31', time: '18:30:00', channel: '모바일', recipient: '정영상', type: '출금', amount: 3000000 },
    { id: '1-1', date: '2025.01.24', time: '12:39:37', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '1-2', date: '2024.12.20', time: '16:12:53', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '1-3', date: '2024.11.15', time: '14:20:00', channel: '모바일', recipient: '정훈영', type: '입금', amount: 50000 },
    { id: '1-4', date: '2024.10.10', time: '09:12:10', channel: '모바일', recipient: '정훈영', type: '입금', amount: 50000 },
    { id: '1-555', date: '2024.10.10', time: '09:12:10', channel: '모바일', recipient: '정훈영', type: '출금', amount: 1100000 },
];

export const TRANSACTIONS_BY_ACCOUNT: Record<string, Transaction[]> = {
  '1': [...UNRESTRICTED_TRANSACTIONS_ACCOUNT_1, ...COMMON_PREVIOUS_TRANSACTIONS_1],
  "2": [],
  "3": [],
  "4": [
    { id: '4-20261215-1', date: '2026.12.15', time: '11:31:27', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20261121-1', date: '2026.11.21', time: '11:31:27', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20261012-1', date: '2026.10.12', time: '11:35:22', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20260810-1', date: '2026.08.10', time: '13:16:11', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20260710-1', date: '2026.07.10', time: '13:16:11', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20260610-1', date: '2026.06.10', time: '13:28:15', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '4-20260110-1', date: '2026.01.10', time: '13:28:15', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    {
      id: "4-20260910-1",
      date: "2026.09.10",
      time: "11:25:45",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "4-20260810-1",
      date: "2026.08.10",
      time: "11:25:45",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "4-20260510-1",
      date: "2026.05.10",
      time: "11:25:45",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "4-20260310-6",
      date: "2026.04.10",
      time: "18:01:05",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "4-20260310-1",
      date: "2026.03.10",
      time: "18:01:05",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    ...buildCheongyakDeposits(),
  ],
  "5": [
    { id: '5-20261215-1', date: '2026.12.15', time: '11:33:52', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20261121-1', date: '2026.11.21', time: '11:33:52', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20261012-1', date: '2026.10.12', time: '12:01:14', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20260810-1', date: '2026.08.10', time: '13:17:00', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20260710-1', date: '2026.07.10', time: '13:17:00', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20260610-1', date: '2026.06.10', time: '13:30:22', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    { id: '5-20260110-1', date: '2026.01.10', time: '13:30:22', channel: '모바일', recipient: '정훈영', type: '입금', amount: 100000 },
    {
      id: "5-20260910-1",
      date: "2026.09.10",
      time: "11:50:30",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-20260810-1",
      date: "2026.08.10",
      time: "11:50:30",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-20260510-1",
      date: "2026.05.10",
      time: "11:50:30",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-20260310-5",
      date: "2026.04.10",
      time: "17:58:35",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-20260310-1",
      date: "2026.03.10",
      time: "17:58:35",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-2025-09",
      date: "2025.09.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-2025-10",
      date: "2025.10.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-2025-11",
      date: "2025.11.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-2025-12",
      date: "2025.12.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
    {
      id: "5-2026-01",
      date: "2026.01.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 100000,
    },
  ],
  "6": [
    { id: '6-20261215-1', date: '2026.12.15', time: '11:31:11', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20261121-1', date: '2026.11.21', time: '11:31:11', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20261012-1', date: '2026.10.12', time: '13:46:05', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20260810-1', date: '2026.08.10', time: '13:18:26', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20260710-1', date: '2026.07.10', time: '13:18:26', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20260610-1', date: '2026.06.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    { id: '6-20260110-1', date: '2026.01.10', time: '13:35:10', channel: '모바일', recipient: '정훈영', type: '입금', amount: 700000 },
    {
      id: "6-20260910-1",
      date: "2026.09.10",
      time: "13:35:10",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-20260810-1",
      date: "2026.08.10",
      time: "13:35:10",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-20260510-1",
      date: "2026.05.10",
      time: "13:35:10",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-20260310-22",
      date: "2026.04.10",
      time: "17:56:01",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-20260310-1",
      date: "2026.03.10",
      time: "17:56:01",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-2026-01-700",
      date: "2026.01.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-2025-12-700",
      date: "2025.12.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-2025-11-700",
      date: "2025.11.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-2025-10-700",
      date: "2025.10.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
    {
      id: "6-2025-09-700",
      date: "2025.09.25",
      time: "09:00:00",
      channel: "모바일",
      recipient: "정훈영",
      type: "입금",
      amount: 700000,
    },
  ],
  "7": [],
};

export const RESTRICTED_TRANSACTIONS_ACCOUNT_1: Transaction[] = [
  { id: 'res-1-20260728-161511', date: '2026.07.28', time: '16:15:11', channel: '모바일', recipient: '이용익', type: '입금', amount: 1000000 },
  { id: 'res-1-20260727-141535', date: '2026.07.27', time: '14:15:35', channel: '모바일', recipient: '이용익', type: '입금', amount: 700000 },
  { id: 'res-1-20260718-232256', date: '2026.07.18', time: '23:22:56', channel: '타행이체', recipient: '여인범', type: '입금', amount: 1250000 },
  { id: 'res-1-20260717-093212', date: '2026.07.17', time: '09:32:12', channel: '모바일', recipient: '이태중', type: '출금', amount: 5000000 },
  { id: 'res-1-20260715-082226', date: '2026.07.15', time: '08:22:26', channel: '모바일', recipient: '이태중', type: '출금', amount: 5000000 },
  { id: 'res-1-20260714-112212', date: '2026.07.14', time: '11:22:12', channel: '모바일', recipient: '이태중', type: '출금', amount: 5000000 },
  { id: 'res-1-20260714-104637', date: '2026.07.14', time: '10:46:37', channel: '전자금융', recipient: '오신택', type: '입금', amount: 13700000 },
  { id: 'res-1-20260714-104620', date: '2026.07.14', time: '10:46:20', channel: '전자금융', recipient: '오신택', type: '입금', amount: 46000000 },
];

/** 홈 메인 계좌 (입출금 저축예금 = id 1) */
export const HOME_MAIN_ACCOUNT_ID = "1";

export function getAccountById(id: string): Account | undefined {
  return ACCOUNTS.find((a) => a.id === id);
}

function getStaticTransactionsByAccountId(
  accountId: string,
  mode: AppMode,
): Transaction[] {
  if (accountId === "1") {
    if (mode === "restricted") {
      return [...RESTRICTED_TRANSACTIONS_ACCOUNT_1, ...COMMON_PREVIOUS_TRANSACTIONS_1];
    }
    return [...UNRESTRICTED_TRANSACTIONS_ACCOUNT_1, ...COMMON_PREVIOUS_TRANSACTIONS_1];
  }
  return TRANSACTIONS_BY_ACCOUNT[accountId] ?? [];
}

function getOverrideKey(accountId: string, mode: AppMode): string {
  return `${TX_OVERRIDE_PREFIX}${mode}_${accountId}`;
}

function getStaticHashKey(accountId: string, mode: AppMode): string {
  return `tx_static_hash_${mode}_${accountId}`;
}

export function getTransactionsByAccountId(
  accountId: string,
  modeOverride?: AppMode,
): Transaction[] {
  let txs: Transaction[] = [];
  const mode = modeOverride ?? getAppMode();
  const staticTxs = getStaticTransactionsByAccountId(accountId, mode);

  if (typeof window !== "undefined" && !modeOverride) {
    const overrideKey = getOverrideKey(accountId, mode);
    const staticHashKey = getStaticHashKey(accountId, mode);
    const staticHash = JSON.stringify(staticTxs.map((t) => t.id));
    const storedHash = window.localStorage.getItem(staticHashKey);

    if (storedHash !== staticHash) {
      window.localStorage.removeItem(overrideKey);
      window.localStorage.setItem(staticHashKey, staticHash);
    }

    const raw = window.localStorage.getItem(overrideKey);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          txs = parsed as Transaction[];
        }
      } catch {
        // ignore
      }
    }
  }

  if (txs.length === 0) {
    txs = staticTxs;
  }

  // Always return sorted chronologically (date descending, then time descending)
  return [...txs].sort((a, b) => {
    const dateComp = b.date.localeCompare(a.date);
    if (dateComp !== 0) return dateComp;
    return b.time.localeCompare(a.time);
  });
}

export function getComputedBalanceByAccountId(
  accountId: string,
  modeOverride?: AppMode,
): number {
  const account = getAccountById(accountId);
  if (!account) return 0;

  const txs = getTransactionsByAccountId(accountId, modeOverride);
  const base = account.baseBalance ?? 0;

  if (accountId === "2") {
    // Sort oldest to newest for forward balance accumulation
    const sortedTxs = [...txs].sort((a, b) => {
      const dateComp = a.date.localeCompare(b.date);
      if (dateComp !== 0) return dateComp;
      return a.time.localeCompare(b.time);
    });

    let currentBalance = base;
    for (const tx of sortedTxs) {
      if (tx.id === '2-w-dg-1') {
        currentBalance = 610773;
      } else if (tx.id === '2-w-dg-2') {
        currentBalance = 1210773;
      } else if (tx.id === '2-w-dg-3') {
        currentBalance = 3010773;
      } else if (tx.id === '2-w-wch-1') {
        currentBalance = 15608000;
      } else if (tx.id === '2-w-dg-4') {
        currentBalance = 13008000;
      } else if (tx.id === '2-w-dg-5') {
        currentBalance = 14608000;
      } else if (tx.id === '2-w-dg-6') {
        currentBalance = 16608000;
      } else if (tx.id.startsWith('2-w-jhy-')) {
        const num = Number(tx.id.replace('2-w-jhy-', ''));
        if (num >= 11) {
          // Do not affect the balance!
        } else {
          if (tx.type === '입금') {
            currentBalance += tx.amount;
          } else {
            currentBalance -= tx.amount;
          }
        }
      } else {
        if (tx.type === '입금') {
          currentBalance += tx.amount;
        } else {
          currentBalance -= tx.amount;
        }
      }
    }
    return currentBalance;
  }

  if (accountId === "1") {
    const sortedTxs = [...txs].sort((a, b) => {
      const dateComp = a.date.localeCompare(b.date);
      if (dateComp !== 0) return dateComp;
      return a.time.localeCompare(b.time);
    });

    let currentBalance = base;
    for (const tx of sortedTxs) {
      if (tx.id === 'unres-1-20261012-191928') {
        currentBalance = 376130;
      } else if (tx.id === 'unres-1-20261011-105833') {
        currentBalance = 28550;
      } else if (tx.id === 'unres-1-20260915-204211') {
        currentBalance = 23870;
      } else if (tx.id === '1-20260526-160145') {
        currentBalance = 5002011;
      } else if (tx.id === '1-20260526-151306') {
        currentBalance = 2011;
      } else if (tx.id === '1-20260526-151241') {
        currentBalance = 2002011;
      } else if (tx.id === '1-20260526-151216') {
        currentBalance = 3802011;
      } else if (tx.id === '1-20260511-103408') {
        currentBalance = 20058000;
      } else if (tx.id === '1-20260511-103759') {
        currentBalance = 18058000;
      } else if (tx.id === '1-20260511-103928') {
        currentBalance = 15258000;
      } else if (tx.id === '1-20260511-113917') {
        currentBalance = 18558000;
      } else if (tx.id === '1-20260429-161116') {
        currentBalance = 4153990;
      } else if (tx.id === '1-20260429-155910') {
        currentBalance = 6003990;
      } else if (tx.id === '1-20260429-155720') {
        currentBalance = 7953990;
      } else if (tx.id === '1-20260417-154401') {
        currentBalance = 2009948;
      } else if (tx.id === '1-20260417-153246') {
        currentBalance = 3309948;
      } else if (tx.id === '1-20260413-105730') {
        currentBalance = 3686637;
      } else if (tx.id === '1-20260410-160825') {
        currentBalance = 2205889;
      } else {
        if (tx.type === '입금') {
          currentBalance += tx.amount;
        } else {
          currentBalance -= tx.amount;
        }
      }
    }
    return currentBalance;
  }

  if (account.type === "입출금") {
    return txs.reduce(
      (sum, tx) => sum + (tx.type === "입금" ? tx.amount : -tx.amount),
      base,
    );
  }

  if (txs.length > 0) {
    return txs.reduce(
      (sum, tx) => sum + (tx.type === "입금" ? tx.amount : -tx.amount),
      base,
    );
  }

  return account.balance;
}

export function isAdminUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  window.localStorage.removeItem(ADMIN_UNLOCKED_KEY);
  return window.sessionStorage.getItem(ADMIN_UNLOCKED_KEY) === "true";
}

export function setAdminUnlocked(unlocked: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ADMIN_UNLOCKED_KEY);
  if (unlocked) {
    window.sessionStorage.setItem(ADMIN_UNLOCKED_KEY, "true");
  } else {
    window.sessionStorage.removeItem(ADMIN_UNLOCKED_KEY);
  }
}

const APP_MODE_EVENT = "banktest-mode-change";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
}

/**
 * 앱 버전 / 모드 조회
 * - 최초 미설정 시 기본값: "v1" (정상 이체 가능 기본 버전)
 * - 설정에서 모드를 선택하면 localStorage + 쿠키에 저장되어 이후 기본 모드로 유지
 * - "restricted": 지급정지 버전 (사고신고 계좌 팝업 표출)
 */
export function getAppMode(): AppMode {
  if (typeof window === "undefined") return "v1";
  const stored = window.localStorage.getItem(APP_MODE_KEY);
  if (stored === "v1" || stored === "restricted") {
    return stored;
  }
  if (stored === "v2") {
    window.localStorage.setItem(APP_MODE_KEY, "v1");
    writeCookie(APP_MODE_KEY, "v1");
    return "v1";
  }
  const fromCookie = readCookie(APP_MODE_KEY);
  if (fromCookie === "v1" || fromCookie === "restricted") {
    window.localStorage.setItem(APP_MODE_KEY, fromCookie);
    return fromCookie;
  }
  if (fromCookie === "v2") {
    window.localStorage.setItem(APP_MODE_KEY, "v1");
    writeCookie(APP_MODE_KEY, "v1");
    return "v1";
  }
  return "v1";
}

export function setAppMode(mode: AppMode): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(APP_MODE_KEY, mode);
  window.localStorage.setItem(
    RESTRICTED_MODE_KEY,
    mode === "restricted" ? "true" : "false",
  );
  writeCookie(APP_MODE_KEY, mode);
  window.dispatchEvent(new CustomEvent<AppMode>(APP_MODE_EVENT, { detail: mode }));
}

export function subscribeAppModeChange(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onModeChange = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === APP_MODE_KEY || e.key.startsWith(TX_OVERRIDE_PREFIX)) {
      callback();
    }
  };
  const onPageShow = () => callback();
  window.addEventListener(APP_MODE_EVENT, onModeChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", onPageShow);
  return () => {
    window.removeEventListener(APP_MODE_EVENT, onModeChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", onPageShow);
  };
}

/** true인 경우 지급정지 버전 (거래 불가 모드) */
export function isRestrictedMode(): boolean {
  return getAppMode() === "restricted";
}

export function setRestrictedMode(restricted: boolean): void {
  setAppMode(restricted ? "restricted" : "v1");
}

export function setTransactionsOverrideByAccountId(
  accountId: string,
  txs: Transaction[],
): void {
  if (typeof window === "undefined") return;
  const overrideKey = getOverrideKey(accountId, getAppMode());
  window.localStorage.setItem(overrideKey, JSON.stringify(txs));
}

export function clearTransactionsOverrideByAccountId(accountId: string): void {
  if (typeof window === "undefined") return;
  const overrideKey = getOverrideKey(accountId, getAppMode());
  window.localStorage.removeItem(overrideKey);
}

