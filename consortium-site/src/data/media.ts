// 영상 아카이브(/consortium/videos/)의 영상 목록입니다. 항목을 하나 추가하고
// GitHub에 올리면 사이트에 자동으로 반영됩니다. 가장 최근 것을 맨 위에 적습니다.
//
// 유튜브 주소는 주소창의 것을 그대로 붙여 넣으면 됩니다.
//   https://www.youtube.com/watch?v=XXXXXXXXXXX
//   https://youtu.be/XXXXXXXXXXX

// 페이지의 구분 버튼입니다. slug 는 주소 끝에 붙는 이름입니다 (예: /videos/#audiobook).
export const videoKinds = [
  { name: '단편영화', slug: 'film' },
  { name: '홍보 영상', slug: 'promo' },
  { name: '오디오북', slug: 'audiobook' },
  { name: '활동 기록', slug: 'records' },
] as const;
export type VideoKind = (typeof videoKinds)[number]['name'];

export type Video = {
  kind: VideoKind;
  /** 영상 제목 */
  title: string;
  /** 제목 위에 구분 옆으로 붙는 짧은 정보 (예: '오키나와(일본)', '답사 · 제주', '9분 37초') */
  note?: string;
  /** 짧은 소개 */
  summary?: string;
  /** 유튜브 주소 */
  youtube?: string;
  /** 썸네일로 쓸 유튜브 자동 장면: 쇼츠는 'oar1'·'oar2'·'oar3', 일반 영상은 '1'·'2'·'3' */
  thumb?: string;
  /** 틀(16:9)에 맞춰 잘릴 때 보여 줄 위치 (예: 'center 40%') */
  thumbFocus?: string;
  /** 유튜브가 아니라 사이트에 직접 올린 영상: public/images/consortium/ 안의 파일 이름 */
  file?: string;
  /** 직접 올린 영상의 표지 그림 파일 이름 */
  poster?: string;
};

/*
  추가 예시:

  {
    kind: '오디오북',
    title: '작품 제목',
    note: '오키나와(일본)',
    youtube: 'https://youtu.be/XXXXXXXXXXX',
  },
*/
export const videos: Video[] = [
  {
    kind: '단편영화',
    title: '〈동기화율 36%〉',
    note: '9분 37초',
    summary:
      '2041년, 사람들의 하루를 또래 평균과 비교해 ‘동기화율’로 보여 주는 세상. 숫자로 측정되는 세상에서 우리를 버티게 하는 것은 무엇일까.',
    youtube: 'https://youtu.be/1UyzjoWCv6A',
  },
  {
    kind: '홍보 영상',
    title: '마음을 잇다, 세상을 잇다',
    note: '30초',
    file: 'film.mp4',
    poster: 'film-poster.webp',
  },
  {
    kind: '오디오북',
    title: '사키야마 다미 《떠올려 줘, 나를》',
    note: '오키나와(일본)',
    youtube: 'https://youtu.be/6Gz-Y5zZrrY',
  },
  {
    kind: '오디오북',
    title: '소설 《백지 무루치》',
    note: '오키나와(일본)',
    youtube: 'https://youtu.be/wapjX__NzQI',
  },
  {
    kind: '활동 기록',
    title: '제주 × 오키나와 4박5일 2편',
    note: '답사 · 제주',
    youtube: 'https://youtu.be/Nm7rplMjz54',
    // 세로 영상(쇼츠)이라 가운데 사진 부분이 보이게 맞춥니다.
    thumb: 'oar1',
  },
  {
    kind: '활동 기록',
    title: '제주 × 오키나와 4박5일 1편',
    note: '답사 · 제주',
    youtube: 'https://youtu.be/uqkbVAeJVQo',
    thumb: 'oardefault',
  },
];
