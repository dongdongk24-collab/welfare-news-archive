const archiveEntries = [
  {
    date: "2027-01-01",
    label: "2027년 1월 1일",
    href: "posts/2027-01-01.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-31",
    label: "2026년 12월 31일",
    href: "posts/2026-12-31.html",
    summary: "복지 전반 15건, 서울시 5건, 광진구 3건"
  },
  {
    date: "2026-12-30",
    label: "2026년 12월 30일",
    href: "posts/2026-12-30.html",
    summary: "복지 전반 14건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-29",
    label: "2026년 12월 29일",
    href: "posts/2026-12-29.html",
    summary: "복지 전반 15건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-28",
    label: "2026년 12월 28일",
    href: "posts/2026-12-28.html",
    summary: "복지 전반 10건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-27",
    label: "2026년 12월 27일",
    href: "posts/2026-12-27.html",
    summary: "복지 전반 6건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-26",
    label: "2026년 12월 26일",
    href: "posts/2026-12-26.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-25",
    label: "2026년 12월 25일",
    href: "posts/2026-12-25.html",
    summary: "복지 전반 4건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-24",
    label: "2026년 12월 24일",
    href: "posts/2026-12-24.html",
    summary: "복지 전반 14건, 서울시 8건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-23",
    label: "2026년 12월 23일",
    href: "posts/2026-12-23.html",
    summary: "복지 전반 16건, 서울시 8건, 광진구 1건"
  },
  {
    date: "2026-12-22",
    label: "2026년 12월 22일",
    href: "posts/2026-12-22.html",
    summary: "복지 전반 14건, 서울시 8건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-21",
    label: "2026년 12월 21일",
    href: "posts/2026-12-21.html",
    summary: "복지 전반 10건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-20",
    label: "2026년 12월 20일",
    href: "posts/2026-12-20.html",
    summary: "복지 전반 4건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-19",
    label: "2026년 12월 19일",
    href: "posts/2026-12-19.html",
    summary: "복지 전반 2건, 서울시 확인된 뉴스 없음, 광진구 2건"
  },
  {
    date: "2026-12-18",
    label: "2026년 12월 18일",
    href: "posts/2026-12-18.html",
    summary: "복지 전반 13건, 서울시 6건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-17",
    label: "2026년 12월 17일",
    href: "posts/2026-12-17.html",
    summary: "복지 전반 16건, 서울시 8건, 광진구 1건"
  },
  {
    date: "2026-12-16",
    label: "2026년 12월 16일",
    href: "posts/2026-12-16.html",
    summary: "복지 전반 15건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-15",
    label: "2026년 12월 15일",
    href: "posts/2026-12-15.html",
    summary: "복지 전반 14건, 서울시 8건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-14",
    label: "2026년 12월 14일",
    href: "posts/2026-12-14.html",
    summary: "복지 전반 14건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-12-13",
    label: "2026년 12월 13일",
    href: "posts/2026-12-13.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-12",
    label: "2026년 12월 12일",
    href: "posts/2026-12-12.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-11",
    label: "2026년 12월 11일",
    href: "posts/2026-12-11.html",
    summary: "복지 전반 14건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-10",
    label: "2026년 12월 10일",
    href: "posts/2026-12-10.html",
    summary: "복지 전반 14건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-09",
    label: "2026년 12월 9일",
    href: "posts/2026-12-09.html",
    summary: "복지 전반 14건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-08",
    label: "2026년 12월 8일",
    href: "posts/2026-12-08.html",
    summary: "복지 전반 15건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-07",
    label: "2026년 12월 7일",
    href: "posts/2026-12-07.html",
    summary: "복지 전반 11건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-06",
    label: "2026년 12월 6일",
    href: "posts/2026-12-06.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-05",
    label: "2026년 12월 5일",
    href: "posts/2026-12-05.html",
    summary: "복지 전반 1건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-04",
    label: "2026년 12월 4일",
    href: "posts/2026-12-04.html",
    summary: "복지 전반 14건, 서울시 확인된 뉴스 없음, 광진구 1건"
  },
  {
    date: "2026-12-03",
    label: "2026년 12월 3일",
    href: "posts/2026-12-03.html",
    summary: "복지 전반 17건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-12-02",
    label: "2026년 12월 2일",
    href: "posts/2026-12-02.html",
    summary: "복지 전반 13건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-12-01",
    label: "2026년 12월 1일",
    href: "posts/2026-12-01.html",
    summary: "복지 전반 14건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-30",
    label: "2026년 11월 30일",
    href: "posts/2026-11-30.html",
    summary: "복지 전반 15건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-29",
    label: "2026년 11월 29일",
    href: "posts/2026-11-29.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-28",
    label: "2026년 11월 28일",
    href: "posts/2026-11-28.html",
    summary: "복지 전반 1건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-27",
    label: "2026년 11월 27일",
    href: "posts/2026-11-27.html",
    summary: "복지 전반 14건, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-11-26",
    label: "2026년 11월 26일",
    href: "posts/2026-11-26.html",
    summary: "복지 전반 15건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-25",
    label: "2026년 11월 25일",
    href: "posts/2026-11-25.html",
    summary: "복지 전반 16건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-24",
    label: "2026년 11월 24일",
    href: "posts/2026-11-24.html",
    summary: "복지 전반 13건, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-11-23",
    label: "2026년 11월 23일",
    href: "posts/2026-11-23.html",
    summary: "복지 전반 14건, 서울시 3건, 광진구 2건"
  },
  {
    date: "2026-11-22",
    label: "2026년 11월 22일",
    href: "posts/2026-11-22.html",
    summary: "복지 전반 3건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-21",
    label: "2026년 11월 21일",
    href: "posts/2026-11-21.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-20",
    label: "2026년 11월 20일",
    href: "posts/2026-11-20.html",
    summary: "복지 전반 14건, 서울시 3건, 광진구 2건"
  },
  {
    date: "2026-11-19",
    label: "2026년 11월 19일",
    href: "posts/2026-11-19.html",
    summary: "복지 전반 15건, 서울시 8건, 광진구 1건"
  },
  {
    date: "2026-11-18",
    label: "2026년 11월 18일",
    href: "posts/2026-11-18.html",
    summary: "복지 전반 12건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-17",
    label: "2026년 11월 17일",
    href: "posts/2026-11-17.html",
    summary: "복지 전반 13건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-16",
    label: "2026년 11월 16일",
    href: "posts/2026-11-16.html",
    summary: "복지 전반 12건, 서울시 8건, 광진구 1건"
  },
  {
    date: "2026-11-15",
    label: "2026년 11월 15일",
    href: "posts/2026-11-15.html",
    summary: "복지 전반 1건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-14",
    label: "2026년 11월 14일",
    href: "posts/2026-11-14.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-13",
    label: "2026년 11월 13일",
    href: "posts/2026-11-13.html",
    summary: "복지 전반 11건, 서울시 5건, 광진구 2건"
  },
  {
    date: "2026-11-12",
    label: "2026년 11월 12일",
    href: "posts/2026-11-12.html",
    summary: "복지 전반 14건, 서울시 8건, 광진구 1건"
  },
  {
    date: "2026-11-11",
    label: "2026년 11월 11일",
    href: "posts/2026-11-11.html",
    summary: "복지 전반 15건, 서울시 9건, 광진구 2건"
  },
  {
    date: "2026-11-10",
    label: "2026년 11월 10일",
    href: "posts/2026-11-10.html",
    summary: "복지 전반 14건, 서울시 6건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-09",
    label: "2026년 11월 9일",
    href: "posts/2026-11-09.html",
    summary: "복지 전반 13건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-08",
    label: "2026년 11월 8일",
    href: "posts/2026-11-08.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-07",
    label: "2026년 11월 7일",
    href: "posts/2026-11-07.html",
    summary: "복지 전반 1건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-06",
    label: "2026년 11월 6일",
    href: "posts/2026-11-06.html",
    summary: "복지 전반 4건, 서울시 2건, 광진구 2건"
  },
  {
    date: "2026-11-05",
    label: "2026년 11월 5일",
    href: "posts/2026-11-05.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-11-04",
    label: "2026년 11월 4일",
    href: "posts/2026-11-04.html",
    summary: "복지 전반 3건, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-11-03",
    label: "2026년 11월 3일",
    href: "posts/2026-11-03.html",
    summary: "복지 전반 5건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-11-02",
    label: "2026년 11월 2일",
    href: "posts/2026-11-02.html",
    summary: "복지 전반 2건, 서울시 1건, 광진구 1건"
  },
  {
    date: "2026-11-01",
    label: "2026년 11월 1일",
    href: "posts/2026-11-01.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 1건"
  },
  {
    date: "2026-10-31",
    label: "2026년 10월 31일",
    href: "posts/2026-10-31.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-30",
    label: "2026년 10월 30일",
    href: "posts/2026-10-30.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-29",
    label: "2026년 10월 29일",
    href: "posts/2026-10-29.html",
    summary: "복지 전반 5건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-10-28",
    label: "2026년 10월 28일",
    href: "posts/2026-10-28.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-10-27",
    label: "2026년 10월 27일",
    href: "posts/2026-10-27.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-26",
    label: "2026년 10월 26일",
    href: "posts/2026-10-26.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 2건"
  },
  {
    date: "2026-10-25",
    label: "2026년 10월 25일",
    href: "posts/2026-10-25.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-24",
    label: "2026년 10월 24일",
    href: "posts/2026-10-24.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-23",
    label: "2026년 10월 23일",
    href: "posts/2026-10-23.html",
    summary: "복지 전반 2건, 서울시 확인된 뉴스 없음, 광진구 1건"
  },
  {
    date: "2026-10-22",
    label: "2026년 10월 22일",
    href: "posts/2026-10-22.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-10-21",
    label: "2026년 10월 21일",
    href: "posts/2026-10-21.html",
    summary: "복지 전반 3건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-10-20",
    label: "2026년 10월 20일",
    href: "posts/2026-10-20.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-19",
    label: "2026년 10월 19일",
    href: "posts/2026-10-19.html",
    summary: "복지 전반 3건, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-10-18",
    label: "2026년 10월 18일",
    href: "posts/2026-10-18.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-17",
    label: "2026년 10월 17일",
    href: "posts/2026-10-17.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-16",
    label: "2026년 10월 16일",
    href: "posts/2026-10-16.html",
    summary: "복지 전반 2건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-15",
    label: "2026년 10월 15일",
    href: "posts/2026-10-15.html",
    summary: "복지 전반 3건, 서울시 5건, 광진구 2건"
  },
  {
    date: "2026-10-14",
    label: "2026년 10월 14일",
    href: "posts/2026-10-14.html",
    summary: "복지 전반 3건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-13",
    label: "2026년 10월 13일",
    href: "posts/2026-10-13.html",
    summary: "복지 전반 5건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-10-12",
    label: "2026년 10월 12일",
    href: "posts/2026-10-12.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-11",
    label: "2026년 10월 11일",
    href: "posts/2026-10-11.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-10",
    label: "2026년 10월 10일",
    href: "posts/2026-10-10.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-09",
    label: "2026년 10월 9일",
    href: "posts/2026-10-09.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-08",
    label: "2026년 10월 8일",
    href: "posts/2026-10-08.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-07",
    label: "2026년 10월 7일",
    href: "posts/2026-10-07.html",
    summary: "복지 전반 2건, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-10-06",
    label: "2026년 10월 6일",
    href: "posts/2026-10-06.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 2건"
  },
  {
    date: "2026-10-05",
    label: "2026년 10월 5일",
    href: "posts/2026-10-05.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-04",
    label: "2026년 10월 4일",
    href: "posts/2026-10-04.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-03",
    label: "2026년 10월 3일",
    href: "posts/2026-10-03.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-02",
    label: "2026년 10월 2일",
    href: "posts/2026-10-02.html",
    summary: "복지 전반 4건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-10-01",
    label: "2026년 10월 1일",
    href: "posts/2026-10-01.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-30",
    label: "2026년 9월 30일",
    href: "posts/2026-09-30.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 3건"
  },
  {
    date: "2026-09-29",
    label: "2026년 9월 29일",
    href: "posts/2026-09-29.html",
    summary: "복지 전반 3건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-28",
    label: "2026년 9월 28일",
    href: "posts/2026-09-28.html",
    summary: "복지 전반 3건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-27",
    label: "2026년 9월 27일",
    href: "posts/2026-09-27.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-26",
    label: "2026년 9월 26일",
    href: "posts/2026-09-26.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-25",
    label: "2026년 9월 25일",
    href: "posts/2026-09-25.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-24",
    label: "2026년 9월 24일",
    href: "posts/2026-09-24.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-23",
    label: "2026년 9월 23일",
    href: "posts/2026-09-23.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-09-22",
    label: "2026년 9월 22일",
    href: "posts/2026-09-22.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-21",
    label: "2026년 9월 21일",
    href: "posts/2026-09-21.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-20",
    label: "2026년 9월 20일",
    href: "posts/2026-09-20.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-19",
    label: "2026년 9월 19일",
    href: "posts/2026-09-19.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-18",
    label: "2026년 9월 18일",
    href: "posts/2026-09-18.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-09-17",
    label: "2026년 9월 17일",
    href: "posts/2026-09-17.html",
    summary: "복지 전반 4건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-09-16",
    label: "2026년 9월 16일",
    href: "posts/2026-09-16.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-09-15",
    label: "2026년 9월 15일",
    href: "posts/2026-09-15.html",
    summary: "복지 전반 4건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-14",
    label: "2026년 9월 14일",
    href: "posts/2026-09-14.html",
    summary: "복지 전반 2건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-09-13",
    label: "2026년 9월 13일",
    href: "posts/2026-09-13.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-12",
    label: "2026년 9월 12일",
    href: "posts/2026-09-12.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-11",
    label: "2026년 9월 11일",
    href: "posts/2026-09-11.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-09-10",
    label: "2026년 9월 10일",
    href: "posts/2026-09-10.html",
    summary: "복지 전반 4건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-09",
    label: "2026년 9월 9일",
    href: "posts/2026-09-09.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-09-08",
    label: "2026년 9월 8일",
    href: "posts/2026-09-08.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-07",
    label: "2026년 9월 7일",
    href: "posts/2026-09-07.html",
    summary: "복지 전반 2건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-06",
    label: "2026년 9월 6일",
    href: "posts/2026-09-06.html",
    summary: "복지 전반 1건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-05",
    label: "2026년 9월 5일",
    href: "posts/2026-09-05.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-04",
    label: "2026년 9월 4일",
    href: "posts/2026-09-04.html",
    summary: "복지 전반 5건, 서울시 1건, 광진구 2건"
  },
  {
    date: "2026-09-03",
    label: "2026년 9월 3일",
    href: "posts/2026-09-03.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-09-02",
    label: "2026년 9월 2일",
    href: "posts/2026-09-02.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-09-01",
    label: "2026년 9월 1일",
    href: "posts/2026-09-01.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-31",
    label: "2026년 8월 31일",
    href: "posts/2026-08-31.html",
    summary: "복지 전반 2건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-08-30",
    label: "2026년 8월 30일",
    href: "posts/2026-08-30.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-29",
    label: "2026년 8월 29일",
    href: "posts/2026-08-29.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-28",
    label: "2026년 8월 28일",
    href: "posts/2026-08-28.html",
    summary: "복지 전반 2건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-27",
    label: "2026년 8월 27일",
    href: "posts/2026-08-27.html",
    summary: "복지 전반 3건, 서울시 1건, 광진구 1건"
  },
  {
    date: "2026-08-26",
    label: "2026년 8월 26일",
    href: "posts/2026-08-26.html",
    summary: "복지 전반 4건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-25",
    label: "2026년 8월 25일",
    href: "posts/2026-08-25.html",
    summary: "복지 전반 3건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-08-24",
    label: "2026년 8월 24일",
    href: "posts/2026-08-24.html",
    summary: "복지 전반 1건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-23",
    label: "2026년 8월 23일",
    href: "posts/2026-08-23.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-22",
    label: "2026년 8월 22일",
    href: "posts/2026-08-22.html",
    summary: "복지 전반 1건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-21",
    label: "2026년 8월 21일",
    href: "posts/2026-08-21.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-20",
    label: "2026년 8월 20일",
    href: "posts/2026-08-20.html",
    summary: "복지 전반 4건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-08-19",
    label: "2026년 8월 19일",
    href: "posts/2026-08-19.html",
    summary: "복지 전반 2건, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-08-18",
    label: "2026년 8월 18일",
    href: "posts/2026-08-18.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-17",
    label: "2026년 8월 17일",
    href: "posts/2026-08-17.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-16",
    label: "2026년 8월 16일",
    href: "posts/2026-08-16.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-15",
    label: "2026년 8월 15일",
    href: "posts/2026-08-15.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-14",
    label: "2026년 8월 14일",
    href: "posts/2026-08-14.html",
    summary: "복지 전반 2건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-08-13",
    label: "2026년 8월 13일",
    href: "posts/2026-08-13.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-12",
    label: "2026년 8월 12일",
    href: "posts/2026-08-12.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-08-11",
    label: "2026년 8월 11일",
    href: "posts/2026-08-11.html",
    summary: "복지 전반 5건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-10",
    label: "2026년 8월 10일",
    href: "posts/2026-08-10.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 3건"
  },
  {
    date: "2026-08-09",
    label: "2026년 8월 9일",
    href: "posts/2026-08-09.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-08",
    label: "2026년 8월 8일",
    href: "posts/2026-08-08.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-07",
    label: "2026년 8월 7일",
    href: "posts/2026-08-07.html",
    summary: "복지 전반 4건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-06",
    label: "2026년 8월 6일",
    href: "posts/2026-08-06.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 2건"
  },
  {
    date: "2026-08-05",
    label: "2026년 8월 5일",
    href: "posts/2026-08-05.html",
    summary: "복지 전반 4건, 서울시 2건, 광진구 2건"
  },
  {
    date: "2026-08-04",
    label: "2026년 8월 4일",
    href: "posts/2026-08-04.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 3건"
  },
  {
    date: "2026-08-03",
    label: "2026년 8월 3일",
    href: "posts/2026-08-03.html",
    summary: "복지 전반 2건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-02",
    label: "2026년 8월 2일",
    href: "posts/2026-08-02.html",
    summary: "복지 전반 2건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-08-01",
    label: "2026년 8월 1일",
    href: "posts/2026-08-01.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-31",
    label: "2026년 7월 31일",
    href: "posts/2026-07-31.html",
    summary: "복지 전반 5건, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-30",
    label: "2026년 7월 30일",
    href: "posts/2026-07-30.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 2건"
  },
  {
    date: "2026-07-29",
    label: "2026년 7월 29일",
    href: "posts/2026-07-29.html",
    summary: "복지 전반 2건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-28",
    label: "2026년 7월 28일",
    href: "posts/2026-07-28.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 3건"
  },
  {
    date: "2026-07-27",
    label: "2026년 7월 27일",
    href: "posts/2026-07-27.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-26",
    label: "2026년 7월 26일",
    href: "posts/2026-07-26.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-25",
    label: "2026년 7월 25일",
    href: "posts/2026-07-25.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-24",
    label: "2026년 7월 24일",
    href: "posts/2026-07-24.html",
    summary: "복지 전반 5건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-23",
    label: "2026년 7월 23일",
    href: "posts/2026-07-23.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-07-22",
    label: "2026년 7월 22일",
    href: "posts/2026-07-22.html",
    summary: "복지 전반 5건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-21",
    label: "2026년 7월 21일",
    href: "posts/2026-07-21.html",
    summary: "복지 전반 4건, 서울시 1건, 광진구 1건"
  },
  {
    date: "2026-07-20",
    label: "2026년 7월 20일",
    href: "posts/2026-07-20.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-19",
    label: "2026년 7월 19일",
    href: "posts/2026-07-19.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-18",
    label: "2026년 7월 18일",
    href: "posts/2026-07-18.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 1건"
  },
  {
    date: "2026-07-17",
    label: "2026년 7월 17일",
    href: "posts/2026-07-17.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-16",
    label: "2026년 7월 16일",
    href: "posts/2026-07-16.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 3건"
  },
  {
    date: "2026-07-15",
    label: "2026년 7월 15일",
    href: "posts/2026-07-15.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-14",
    label: "2026년 7월 14일",
    href: "posts/2026-07-14.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-13",
    label: "2026년 7월 13일",
    href: "posts/2026-07-13.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-12",
    label: "2026년 7월 12일",
    href: "posts/2026-07-12.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-11",
    label: "2026년 7월 11일",
    href: "posts/2026-07-11.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-10",
    label: "2026년 7월 10일",
    href: "posts/2026-07-10.html",
    summary: "복지 전반 4건, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-07-09",
    label: "2026년 7월 9일",
    href: "posts/2026-07-09.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-08",
    label: "2026년 7월 8일",
    href: "posts/2026-07-08.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 2건"
  },
  {
    date: "2026-07-07",
    label: "2026년 7월 7일",
    href: "posts/2026-07-07.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-06",
    label: "2026년 7월 6일",
    href: "posts/2026-07-06.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 2건"
  },
  {
    date: "2026-07-05",
    label: "2026년 7월 5일",
    href: "posts/2026-07-05.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-04",
    label: "2026년 7월 4일",
    href: "posts/2026-07-04.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-03",
    label: "2026년 7월 3일",
    href: "posts/2026-07-03.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-07-02",
    label: "2026년 7월 2일",
    href: "posts/2026-07-02.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 1건"
  },
  {
    date: "2026-07-01",
    label: "2026년 7월 1일",
    href: "posts/2026-07-01.html",
    summary: "복지 전반 5건, 서울시 확인된 뉴스 없음, 광진구 2건"
  },
  {
    date: "2026-06-30",
    label: "2026년 6월 30일",
    href: "posts/2026-06-30.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-29",
    label: "2026년 6월 29일",
    href: "posts/2026-06-29.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-28",
    label: "2026년 6월 28일",
    href: "posts/2026-06-28.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-27",
    label: "2026년 6월 27일",
    href: "posts/2026-06-27.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-26",
    label: "2026년 6월 26일",
    href: "posts/2026-06-26.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-25",
    label: "2026년 6월 25일",
    href: "posts/2026-06-25.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-24",
    label: "2026년 6월 24일",
    href: "posts/2026-06-24.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 1건"
  },
  {
    date: "2026-06-23",
    label: "2026년 6월 23일",
    href: "posts/2026-06-23.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-22",
    label: "2026년 6월 22일",
    href: "posts/2026-06-22.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-21",
    label: "2026년 6월 21일",
    href: "posts/2026-06-21.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-20",
    label: "2026년 6월 20일",
    href: "posts/2026-06-20.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-19",
    label: "2026년 6월 19일",
    href: "posts/2026-06-19.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-18",
    label: "2026년 6월 18일",
    href: "posts/2026-06-18.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-17",
    label: "2026년 6월 17일",
    href: "posts/2026-06-17.html",
    summary: "복지 전반 5건, 서울시 5건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-16",
    label: "2026년 6월 16일",
    href: "posts/2026-06-16.html",
    summary: "복지 전반 5건, 서울시 1건, 광진구 3건"
  },
  {
    date: "2026-06-15",
    label: "2026년 6월 15일",
    href: "posts/2026-06-15.html",
    summary: "복지 전반 5건, 서울시 4건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-14",
    label: "2026년 6월 14일",
    href: "posts/2026-06-14.html",
    summary: "복지 전반 5건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-13",
    label: "2026년 6월 13일",
    href: "posts/2026-06-13.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-12",
    label: "2026년 6월 12일",
    href: "posts/2026-06-12.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 2건, 광진구 1건"
  },
  {
    date: "2026-06-11",
    label: "2026년 6월 11일",
    href: "posts/2026-06-11.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-10",
    label: "2026년 6월 10일",
    href: "posts/2026-06-10.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 4건, 광진구 1건"
  },
  {
    date: "2026-06-09",
    label: "2026년 6월 9일",
    href: "posts/2026-06-09.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-08",
    label: "2026년 6월 8일",
    href: "posts/2026-06-08.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 4건, 광진구 2건"
  },
  {
    date: "2026-06-07",
    label: "2026년 6월 7일",
    href: "posts/2026-06-07.html",
    summary: "복지 전반 2건, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-06",
    label: "2026년 6월 6일",
    href: "posts/2026-06-06.html",
    summary: "복지 전반 확인된 뉴스 없음, 서울시 확인된 뉴스 없음, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-05",
    label: "2026년 6월 5일",
    href: "posts/2026-06-05.html",
    summary: "복지 전반 5건, 서울시 확인된 뉴스 없음, 광진구 1건"
  },
  {
    date: "2026-06-02",
    label: "2026년 6월 2일",
    href: "posts/2026-06-02.html",
    summary: "복지 전반 5건, 서울시 3건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-04",
    label: "2026년 6월 4일",
    href: "posts/2026-06-04.html",
    summary: "복지 전반 3건, 서울시 1건, 광진구 1건"
  },
  {
    date: "2026-06-03",
    label: "2026년 6월 3일",
    href: "posts/2026-06-03.html",
    summary: "복지 전반 2건, 서울시 1건, 광진구 확인된 뉴스 없음"
  },
  {
    date: "2026-06-01",
    label: "2026년 6월 1일",
    href: "posts/2026-06-01.html",
    summary: "복지 전반 3건, 서울시 3건, 광진구 1건"
  }
];

archiveEntries.sort((a, b) => b.date.localeCompare(a.date));

const normalize = (value) => value.toString().trim().toLowerCase().replace(/\s+/g, " ");
const compactDate = (value) => value.replace(/[^0-9]/g, "");
const pad = (value) => value.toString().padStart(2, "0");
const formatDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

function renderArchiveList(entries) {
  const list = document.querySelector("[data-archive-list]");
  if (!list) return;

  const entriesByMonth = entries.reduce((groups, entry) => {
    const monthKey = entry.date.slice(0, 7);
    if (!groups.has(monthKey)) groups.set(monthKey, []);
    groups.get(monthKey).push(entry);
    return groups;
  }, new Map());

  const monthGroups = Array.from(entriesByMonth.entries());
  const newestYear = Number(monthGroups[0]?.[0].slice(0, 4));

  const monthButtons = monthGroups.map(([monthKey, monthEntries], index) => {
    const [year, month] = monthKey.split("-").map(Number);
    const monthLabel = year === newestYear ? `${month}월` : `${year}년 ${month}월`;
    return `
      <button class="archive-month-tab" type="button" role="tab"
        id="archive-tab-${monthKey}" aria-controls="archive-panel-${monthKey}"
        aria-selected="${index === 0}" tabindex="${index === 0 ? "0" : "-1"}"
        data-archive-month="${monthKey}">
        <span>${monthLabel}</span>
        <small>${monthEntries.length}일</small>
      </button>
    `;
  }).join("");

  const monthPanels = monthGroups.map(([monthKey, monthEntries], index) => {
    const cards = monthEntries.map((entry) => `
      <a class="archive-link" href="${entry.href}">
        <span class="date">${entry.label}</span>
        <span class="summary">${entry.summary}</span>
      </a>
    `).join("");

    return `
      <div class="archive-month-panel" role="tabpanel"
        id="archive-panel-${monthKey}" aria-labelledby="archive-tab-${monthKey}"
        ${index === 0 ? "" : "hidden"}>${cards}</div>
    `;
  }).join("");

  list.innerHTML = `
    <div class="archive-month-tabs" role="tablist" aria-label="월 선택">${monthButtons}</div>
    <div class="archive-month-panels">${monthPanels}</div>
  `;

  const tabs = Array.from(list.querySelectorAll("[data-archive-month]"));
  const selectMonth = (selectedTab) => {
    tabs.forEach((tab) => {
      const selected = tab === selectedTab;
      tab.setAttribute("aria-selected", selected.toString());
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(`archive-panel-${tab.dataset.archiveMonth}`);
      if (panel) panel.hidden = !selected;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectMonth(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      selectMonth(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
}

function bindManualUpdate() {
  const button = document.querySelector("[data-trigger-update]");
  const message = document.querySelector("[data-trigger-message]");
  if (!button || !message) return;

  button.addEventListener("click", async () => {
    const pin = window.prompt("수집 실행 비밀번호가 설정되어 있으면 입력해 주세요. 없으면 빈칸으로 확인을 누르세요.") || "";
    button.disabled = true;
    button.textContent = "수집 실행 요청 중";
    message.textContent = "GitHub Actions에 뉴스 수집 작업을 요청하고 있습니다.";

    try {
      const response = await fetch("/api/trigger-update", {
        method: "POST",
        headers: pin ? { "x-update-pin": pin } : {},
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.message || "수집 실행 요청에 실패했습니다.");
      }
      message.textContent = data.message || "뉴스 수집 작업을 시작했습니다. 1~3분 뒤 새로고침해 주세요.";
      button.textContent = "수집 요청 완료";
    } catch (error) {
      message.textContent = error.message || "수집 실행 요청에 실패했습니다. Vercel 환경변수를 확인해 주세요.";
      button.textContent = "오늘 자료 수집 실행";
    } finally {
      setTimeout(() => {
        button.disabled = false;
        if (button.textContent === "수집 요청 완료") button.textContent = "오늘 자료 수집 실행";
      }, 3000);
    }
  });
}

function bindDateSearch() {
  const input = document.querySelector("[data-date-search]");
  const message = document.querySelector("[data-date-message]");
  const button = document.querySelector("[data-date-button]");
  const toggle = document.querySelector("[data-calendar-toggle]");
  const calendar = document.querySelector("[data-calendar]");
  const field = document.querySelector(".calendar-field");
  if (!input || !message || !button || !toggle || !calendar || !field) return;

  const availableDates = new Set(archiveEntries.map((entry) => entry.date));
  let selectedDate = archiveEntries[0]?.date || formatDate(new Date());
  let viewDate = new Date(`${selectedDate}T00:00:00`);

  const findEntry = () => {
    const raw = input.value;
    const normalized = normalize(raw);
    const digits = compactDate(raw);

    return archiveEntries.find((entry) => {
      const entryDigits = compactDate(entry.date);
      return entry.date === normalized || entry.label.includes(raw.trim()) || entryDigits === digits;
    });
  };

  const syncMessage = () => {
    const entry = findEntry();
    message.textContent = entry ? `${entry.label} 페이지가 있습니다.` : "아직 해당 날짜의 아카이브가 없습니다.";
  };

  const openCalendar = () => {
    calendar.hidden = false;
    renderCalendar();
  };

  const closeCalendar = () => {
    calendar.hidden = true;
  };

  const toggleCalendar = (event) => {
    event.stopPropagation();
    if (calendar.hidden) openCalendar();
    else closeCalendar();
  };

  const goToDate = () => {
    const entry = findEntry();
    if (entry) {
      window.location.href = entry.href;
      return;
    }

    message.textContent = "아직 해당 날짜의 아카이브가 없습니다.";
  };

  function renderCalendar() {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const first = new Date(year, month, 1);
    const start = new Date(year, month, 1 - first.getDay());
    const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

    const days = Array.from({ length: 42 }, (_, index) => {
      const day = new Date(start);
      day.setDate(start.getDate() + index);
      const value = formatDate(day);
      const outside = day.getMonth() !== month;
      const available = availableDates.has(value);
      const selected = value === selectedDate;
      const className = [
        "calendar-day",
        outside ? "outside" : "",
        available ? "available" : "unavailable",
        selected ? "selected" : ""
      ].filter(Boolean).join(" ");

      return `<button class="${className}" type="button" data-calendar-date="${value}">${day.getDate()}</button>`;
    }).join("");

    calendar.innerHTML = `
      <div class="calendar-head">
        <button class="calendar-nav" type="button" aria-label="이전 달" data-calendar-prev>‹</button>
        <div class="calendar-title">${year}년 ${month + 1}월</div>
        <button class="calendar-nav" type="button" aria-label="다음 달" data-calendar-next>›</button>
      </div>
      <div class="calendar-weekdays">${weekdays.map((day) => `<span>${day}</span>`).join("")}</div>
      <div class="calendar-grid">${days}</div>
    `;
  }

  input.value = selectedDate;
  syncMessage();

  input.addEventListener("click", (event) => {
    event.stopPropagation();
    openCalendar();
  });
  input.addEventListener("focus", openCalendar);
  toggle.addEventListener("click", toggleCalendar);
  button.addEventListener("click", goToDate);

  calendar.addEventListener("click", (event) => {
    event.stopPropagation();
    const previous = event.target.closest("[data-calendar-prev]");
    const next = event.target.closest("[data-calendar-next]");
    const day = event.target.closest("[data-calendar-date]");

    if (previous) {
      event.preventDefault();
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
      renderCalendar();
      return;
    }

    if (next) {
      event.preventDefault();
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
      renderCalendar();
      return;
    }

    if (day) {
      selectedDate = day.dataset.calendarDate;
      input.value = selectedDate;
      viewDate = new Date(`${selectedDate}T00:00:00`);
      syncMessage();
      renderCalendar();
    }
  });

  field.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  document.addEventListener("click", (event) => {
    if (!field.contains(event.target)) closeCalendar();
  });
}

function resultTemplate(item) {
  const stars = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
  return `
    <article class="result-item">
      <div class="result-meta">${item.dateLabel} · ${item.section} · <span>${stars}</span></div>
      <h3><a href="${item.page}">${item.title}</a></h3>
      <p>${item.summary}</p>
      <p class="source"><a href="${item.url}" target="_blank" rel="noopener noreferrer">원문 보기</a></p>
    </article>
  `;
}

function flattenNewsData(newsData, entry) {
  return (newsData.sections || []).flatMap((section) => {
    return (section.items || []).map((item) => ({
      ...item,
      date: item.date || newsData.date,
      dateLabel: item.dateLabel || entry.label,
      page: item.page || entry.href,
      section: item.section || section.name
    }));
  });
}

async function loadSearchIndex() {
  const dynamicItems = await Promise.all(archiveEntries.map(async (entry) => {
    try {
      const response = await fetch(`data/news-${entry.date}.json`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Missing ${entry.date}`);
      return flattenNewsData(await response.json(), entry);
    } catch (error) {
      return [];
    }
  }));

  const flattened = dynamicItems.flat();
  if (flattened.length) return flattened;

  const response = await fetch("data/search-index.json", { cache: "no-store" });
  return response.json();
}

async function bindKeywordSearch() {
  const input = document.querySelector("[data-keyword-search]");
  const results = document.querySelector("[data-search-results]");
  const count = document.querySelector("[data-result-count]");
  if (!input || !results || !count) return;

  let index = [];
  try {
    index = await loadSearchIndex();
  } catch (error) {
    results.innerHTML = `<p class="empty">검색 데이터를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.</p>`;
    return;
  }

  const renderResults = () => {
    const query = normalize(input.value);
    if (!query) {
      count.textContent = "검색어를 입력하면 누적된 기사 중에서 찾아드립니다.";
      results.innerHTML = "";
      return;
    }

    const terms = query.split(" ").filter(Boolean);
    const matches = index.filter((item) => {
      const haystack = normalize([
        item.dateLabel,
        item.section,
        item.title,
        item.summary,
        item.insight,
        ...(item.subtitles || [])
      ].join(" "));
      return terms.every((term) => haystack.includes(term));
    });

    count.textContent = `${matches.length}건을 찾았습니다.`;
    results.innerHTML = matches.length
      ? matches.map(resultTemplate).join("")
      : `<p class="empty">일치하는 기사가 없습니다. 다른 표현으로 검색해 보세요.</p>`;
  };

  input.addEventListener("input", renderResults);
}

renderArchiveList(archiveEntries);
bindManualUpdate();
bindDateSearch();
bindKeywordSearch();

