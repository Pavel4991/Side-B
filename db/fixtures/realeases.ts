export type VinylCondition = 'M' | 'NM' | 'VG+' | 'VG' | 'G' | 'F'

export type VinylFormat = 'LP' | '2xLP' | 'EP' | '7"' | '10"' | 'BoxSet'

export interface Track {
  id: string
  releaseId: string
  position: string
  title: string
  duration?: string
}

export interface Release {
  id: string
  slug: string
  title: string
  artistId: string
  genreId: string
  label: string
  catalogNumber?: string
  releaseYear: number
  country?: string
  format: VinylFormat
  speed?: '33 RPM' | '45 RPM'
  isColoredVinyl: boolean
  mediaCondition: VinylCondition
  sleeveCondition: VinylCondition
  price: number
  stock: number
  description?: string
  coverUrl?: string | null
  tracks: Track[]
  createdAt: string
}

export const Releases: Release[] = [
  {
    id: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
    slug: 'acdc-highway-to-hell',
    title: 'Highway To Hell',
    artistId: 'bd3623f9-a871-4c3d-9ecc-f59d79ac0411',
    genreId: '0aaa0ad6-1fa7-42ae-91a1-2f12b8a17e1b',
    label: 'Columbia',
    catalogNumber: 'E 80206',
    releaseYear: 2003,
    country: 'USA',
    format: 'LP',
    isColoredVinyl: false,

    mediaCondition: 'M',
    sleeveCondition: 'M',
    price: 17200,
    stock: 2,

    description:
      'Ремастированное издание на виниле альбома 1979 года Highway to Hell рок-группы AC/DC, вышедшее в 2003 году. Пластинка была записана в лондонской студии Roundhouse Studios и американской Criteria Studios в Майами. Альбом получил 7-кратный платиновый статус в США и занял в чартах этой страны 17-е место, в Великобритании поднялся до 8-й строчки хит-парада и был награжден "золотым диском", а во Франции пробился на 2-е место. Пластинка стала не только последней, записанной с участием Бона Скотта, но также и самой продаваемой с этим вокалистом.AC/DC - одна из самых успешных групп в истории музыки, она была основана в 1973 году в Австралии, в следующем году был записан первый сингл "Can I Sit Next to You Girl", ставший единственным релизом с вокалистом Дейвом Эвансом. Дебютный диск High Voltage вышел в Австралии в 1975 году уже с новым вокалистом - Боном Скоттом. Несмотря на его смерть в 1980 году, группа нашла в себе силы продолжить свою деятельность - и с новым вокалистом Брайаном Джонсоном достигла еще больших успехов. Первый же диск с ним Back In Black стал самым продаваемым за всю карьеру AC/DC, только в США у этого альбома 22-кратный платиновый статус. Последний на сегодняшний день номерной релиз коллектива Black Ice дебютировал на 1-м месте чартов 29 стран! Все альбомы AC/DC стали, как минимум, платиновыми в США. Общие продажи группы - более 150 миллионов экземпляров по всему миру.',
    coverUrl: '/covers/acdc-highway-to-hell.jpg',
    tracks: [
      {
        id: 't-1',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'A1',
        title: 'Highway To Hell',
      },
      {
        id: 't-2',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'A2',
        title: 'Girls Got Rhythm',
      },
      {
        id: 't-3',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'A3',
        title: 'Walk All Over You',
      },
      {
        id: 't-4',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'A4',
        title: 'Touch Too Much',
      },
      {
        id: 't-5',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'A5',
        title: 'Beating Around The Bush',
      },
      {
        id: 't-6',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'B1',
        title: 'Shot Down In Flames',
      },
      {
        id: 't-7',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'B2',
        title: 'Get It Hot',
      },
      {
        id: 't-8',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'B3',
        title: "If You Want Blood (You've Got It)",
      },
      {
        id: 't-9',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'B4',
        title: 'Love Hungry Man',
      },
      {
        id: 't-10',
        releaseId: '7f45ab00-5cdc-42f3-b140-f89765fde54f',
        position: 'B5',
        title: 'Night Prowler',
      },
    ],
    createdAt: '2026-12-27T10:14:00.123Z',
  },
]
