import { type Artist } from "../../modules/artist/artist-types.ts";
import { type Song } from "../../modules/song/song-types.ts";

type ArtistWithStringId = Omit<Artist, "id"> & { id: string };
type SongWithStringId = Omit<Song, "artists" | "id"> & { artists: Array<ArtistWithStringId>; id: string };

// Seeded with src/scripts/seed-song-fixture-data.ts
export const songFixtures: Array<SongWithStringId> = [
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5ruzrDWcT0vuJIOMW7gMnW",
    id: "5ruzrDWcT0vuJIOMW7gMnW",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "The Adults Are Talking",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5ncofiedz9Ej6YkvvXMKVn",
    id: "5ncofiedz9Ej6YkvvXMKVn",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "Not The Same Anymore",
  },
  {
    artists: [
      {
        id: "7pbDxGE6nQSZVfiFdq9lOL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb901ccc452604c427ef5f202f",
        name: "Rex Orange County",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-10-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/4EWBhKf1fOFnyMtUzACXEc",
    id: "4EWBhKf1fOFnyMtUzACXEc",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273733e6d7818eef87d20df86b5",
    title: "Pluto Projector",
  },
  {
    artists: [
      {
        id: "5p9HO3XC5P3BLxJs5Mtrhm",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4113d395582d3667b7978430",
        name: "Djo",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-09-13T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3vjs2MDHoF9xhylNg6Y9un",
    id: "3vjs2MDHoF9xhylNg6Y9un",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2735b97ef03e581f7ab1cea9c48",
    title: "Chateau (Feel Alright)",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-05-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1XrSjpNe49IiygZfzb74pk",
    id: "1XrSjpNe49IiygZfzb74pk",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fc1bc1cf80c431c2bdbde601",
    title: "What Once Was",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1aOxOpH4AkGAd8OMrKjyNY",
    id: "1aOxOpH4AkGAd8OMrKjyNY",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "Why Are Sundays So Depressing",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-05-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5u9cuDcYdOpSRB7fAYXXdp",
    id: "5u9cuDcYdOpSRB7fAYXXdp",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fc1bc1cf80c431c2bdbde601",
    title: "Marcel",
  },
  {
    artists: [
      {
        id: "0NIPkIjTV8mB795yEIiPYL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebfde4e7d59f6d8868e2ffdaf5",
        name: "Wallows",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-03-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5naar7XewEOAjOywIp6Jjq",
    id: "5naar7XewEOAjOywIp6Jjq",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27384feca0133d9a8e6539a8325",
    title: "Remember When",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-08-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1NjzNt18LlNTuJYErYGvbQ",
    id: "1NjzNt18LlNTuJYErYGvbQ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273280a001e43c93792dd1e27c7",
    title: "She Needs Him",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-03-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3Y4rUyw7XBCK6hGHCOt6rp",
    id: "3Y4rUyw7XBCK6hGHCOt6rp",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273f07ef193e0bb6a238ea37f0a",
    title: "Call It Fate, Call It Karma",
  },
  {
    artists: [
      {
        id: "3Sz7ZnJQBIHsXLUSo0OQtM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc9aca5b6d4c528caf75e8a1d",
        name: "Mac DeMarco",
      },
    ],
    audioPreviewUrl: null,
    date: "2012-10-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3HlK8txWAdtKMrbsqX40pl",
    id: "3HlK8txWAdtKMrbsqX40pl",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739d377496c6bc8724b521222d",
    title: "Freaking Out the Neighborhood",
  },
  {
    artists: [
      {
        id: "3Sz7ZnJQBIHsXLUSo0OQtM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc9aca5b6d4c528caf75e8a1d",
        name: "Mac DeMarco",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-05-05T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/4LpUpiYoZ2M3Z1kmhn4EQo",
    id: "4LpUpiYoZ2M3Z1kmhn4EQo",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739f1b21f21b13ff2d3e891f6b",
    title: "Still Beating",
  },
  {
    artists: [
      {
        id: "5p9HO3XC5P3BLxJs5Mtrhm",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4113d395582d3667b7978430",
        name: "Djo",
      },
    ],
    audioPreviewUrl: null,
    date: "2022-09-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1yQkAv4xtapCBCzI8q1QGF",
    id: "1yQkAv4xtapCBCzI8q1QGF",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fddfffec51b4580acae727c1",
    title: "Change",
  },
  {
    artists: [
      {
        id: "6p2HnfM955TI1bX34dkLnI",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb42ba5ff4f62126b3c96803f6",
        name: "The Backseat Lovers",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-01-27T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/74f0dpqHhTeTJzs4pmZ1yq",
    id: "74f0dpqHhTeTJzs4pmZ1yq",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2738386795a636d72e74c958590",
    title: "Pool House",
  },
  {
    artists: [
      {
        id: "3Sz7ZnJQBIHsXLUSo0OQtM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc9aca5b6d4c528caf75e8a1d",
        name: "Mac DeMarco",
      },
    ],
    audioPreviewUrl: null,
    date: "2014-04-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7H7NyZ3G075GqPx2evsfeb",
    id: "7H7NyZ3G075GqPx2evsfeb",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273ec6e9c13eeed14eedbd5f7c9",
    title: "Chamber Of Reflection",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2t0wwvR15fc3K1ey8OiOaN",
    id: "2t0wwvR15fc3K1ey8OiOaN",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "Selfless",
  },
  {
    artists: [
      {
        id: "0NIPkIjTV8mB795yEIiPYL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebfde4e7d59f6d8868e2ffdaf5",
        name: "Wallows",
      },
      {
        id: "3l0CmX0FuQjFxr8SK7Vqag",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4804c4a44c85afea1a72d1bd",
        name: "Clairo",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-03-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/57RA3JGafJm5zRtKJiKPIm",
    id: "57RA3JGafJm5zRtKJiKPIm",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27384feca0133d9a8e6539a8325",
    title: "Are You Bored Yet? (feat. Clairo)",
  },
  {
    artists: [
      {
        id: "5p9HO3XC5P3BLxJs5Mtrhm",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4113d395582d3667b7978430",
        name: "Djo",
      },
    ],
    audioPreviewUrl: null,
    date: "2022-09-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3qhlB30KknSejmIvZZLjOD",
    id: "3qhlB30KknSejmIvZZLjOD",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fddfffec51b4580acae727c1",
    title: "End of Beginning",
  },
  {
    artists: [
      {
        id: "5gSzpQeKekCGJTR9hcWwKF",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebe94539aaa5a762c4f816790f",
        name: "Concorde",
      },
      {
        id: "7b6v5ZQ3Hg7fPFhchvNoTt",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb1332fd0a5cfe5b32ddd05fed",
        name: "Clément Froissart",
      },
    ],
    audioPreviewUrl: null,
    date: "2012-05-21T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2YTxJzuw6szzgsstEo80Dh",
    id: "2YTxJzuw6szzgsstEo80Dh",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273410dab983ce897cb8294e328",
    title: "Just Kiss Her",
  },
  {
    artists: [
      {
        id: "1QfpRUtH14JLoY6F6AYmwt",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebac0cf9393fac717f7fc1e9cd",
        name: "The Rare Occasions",
      },
    ],
    audioPreviewUrl: null,
    date: "2021-12-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0sTlGEld0h8kIPZaKDYUf4",
    id: "0sTlGEld0h8kIPZaKDYUf4",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273598721fc8c9dde3f65a73a08",
    title: "Notion",
  },
  {
    artists: [
      {
        id: "0m5FakHKCQdA7UN0PIzMcL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4a0ff79c4f265a74b3037b22",
        name: "Current Joys",
      },
    ],
    audioPreviewUrl: null,
    date: "2015-03-08T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3pyyGVqWvRMq43qtJBzxe0",
    id: "3pyyGVqWvRMq43qtJBzxe0",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273598ddce1c2fd05f5987ecb67",
    title: "Kids",
  },
  {
    artists: [
      {
        id: "3Sz7ZnJQBIHsXLUSo0OQtM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc9aca5b6d4c528caf75e8a1d",
        name: "Mac DeMarco",
      },
    ],
    audioPreviewUrl: null,
    date: "2012-10-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6jgkEbmQ2F2onEqsEhiliL",
    id: "6jgkEbmQ2F2onEqsEhiliL",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739d377496c6bc8724b521222d",
    title: "My Kind of Woman",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1BLOVHYYlH4JUHQGcpt75R",
    id: "1BLOVHYYlH4JUHQGcpt75R",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "Ode To The Mets",
  },
  {
    artists: [
      {
        id: "0U7iI0Dk4Ojvi17nZboNO4",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb080c868c83bba9ba37f13639",
        name: "Vacations",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5TuTHrKzN6NweeQaKkBNb7",
    id: "5TuTHrKzN6NweeQaKkBNb7",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2733fe10c957fc57e5dd7c1db24",
    title: "Relax",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-08-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1zFbBrZmJr1Z49HYe84dBg",
    id: "1zFbBrZmJr1Z49HYe84dBg",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273280a001e43c93792dd1e27c7",
    title: "Harvey",
  },
  {
    artists: [
      {
        id: "5INjqkS1o8h1imAzPqGZBb",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebe412a782245eb20d9626c601",
        name: "Tame Impala",
      },
    ],
    audioPreviewUrl: null,
    date: "2015-07-17T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5M4yti0QxgqJieUYaEXcpw",
    id: "5M4yti0QxgqJieUYaEXcpw",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739e1cfc756886ac782e363d79",
    title: "Eventually",
  },
  {
    artists: [
      {
        id: "4mLJ3XfOM5FPjSAWdQ2Jk7",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb40e524c1e6dd57b9946708ed",
        name: "Dr. Dog",
      },
    ],
    audioPreviewUrl: null,
    date: "2010-11-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0UV5zxRMz6AO4ZwUOZNIKI",
    id: "0UV5zxRMz6AO4ZwUOZNIKI",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2730478062bc04df0947d232fcb",
    title: "Where'd All the Time Go?",
  },
  {
    artists: [
      {
        id: "5J81VungUjSVHxlPpTI9KG",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb57e304470606c0f284d6c748",
        name: "Mild High Club",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-08-26T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/4I77FZbsed188zTLXXXWfQ",
    id: "4I77FZbsed188zTLXXXWfQ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27396bc7d5bd0b6488de76598ab",
    title: "Skiptracing",
  },
  {
    artists: [
      {
        id: "5INjqkS1o8h1imAzPqGZBb",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebe412a782245eb20d9626c601",
        name: "Tame Impala",
      },
    ],
    audioPreviewUrl: null,
    date: "2015-07-17T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0xtIp0lgccN85GfGOekS5L",
    id: "0xtIp0lgccN85GfGOekS5L",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739e1cfc756886ac782e363d79",
    title: "Yes I'm Changing",
  },
  {
    artists: [
      {
        id: "7bu3H8JO7d0UbMoVzbo70s",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdd427c765c409ec02dc3a868",
        name: "The Cure",
      },
    ],
    audioPreviewUrl: null,
    date: "1980-04-18T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/77HYwsktlwB37zyEH9dgYY",
    id: "77HYwsktlwB37zyEH9dgYY",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734f6d78b7fb2ba87ed33fcd7e",
    title: "Play For Today",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-05-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5wv2XK6ms7KBBVDD1cOwlx",
    id: "5wv2XK6ms7KBBVDD1cOwlx",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fc1bc1cf80c431c2bdbde601",
    title: "Cool with You",
  },
  {
    artists: [
      {
        id: "02kdhp1Z48deZjfApFZxHk",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3c4d0acddc2f0a16a613e7fe",
        name: "Neon Apartments",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-05-04T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3EUIi6lgPoIYtgpcQfN1ht",
    id: "3EUIi6lgPoIYtgpcQfN1ht",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273260a2a3103f8286b38480719",
    title: "Burning Cars",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-08-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6RG8y3WSNUE3DcIC3eQCXO",
    id: "6RG8y3WSNUE3DcIC3eQCXO",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273280a001e43c93792dd1e27c7",
    title: "Blue Lips",
  },
  {
    artists: [
      {
        id: "0m5FakHKCQdA7UN0PIzMcL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4a0ff79c4f265a74b3037b22",
        name: "Current Joys",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-01-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7sIx70dGj3VBiHWr0KZXfD",
    id: "7sIx70dGj3VBiHWr0KZXfD",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273aa34e56c440a5e8790b524c3",
    title: "Blondie",
  },
  {
    artists: [
      {
        id: "5J81VungUjSVHxlPpTI9KG",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb57e304470606c0f284d6c748",
        name: "Mild High Club",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-08-26T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3BIzHNxAQbRTY4LCp1oMR1",
    id: "3BIzHNxAQbRTY4LCp1oMR1",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27396bc7d5bd0b6488de76598ab",
    title: "Tesselation",
  },
  {
    artists: [
      {
        id: "56ZTgzPBDge0OvCGgMO3OY",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb3e38a46a56a423d8f741c09",
        name: "Beach House",
      },
    ],
    audioPreviewUrl: null,
    date: "2010-01-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/56eSclzdXaWU5jOJ7DX7Vp",
    id: "56eSclzdXaWU5jOJ7DX7Vp",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273a9a2f4dbb6ce31157d2e4783",
    title: "Silver Soul",
  },
  {
    artists: [
      {
        id: "0U7iI0Dk4Ojvi17nZboNO4",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb080c868c83bba9ba37f13639",
        name: "Vacations",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0JIMT9gzLIIz0esKLyjbKf",
    id: "0JIMT9gzLIIz0esKLyjbKf",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2732eb4d117b70ea7ac2c24e316",
    title: "Telephones",
  },
  {
    artists: [
      {
        id: "3CDKmzJu6uwEGnPLLZffpD",
        imageUrl: "https://i.scdn.co/image/ab6772690000c46cb8af37ba12c1ad7ebcc63c25",
        name: "Frankie Valli",
      },
    ],
    audioPreviewUrl: null,
    date: "2003-01-14T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6ft9PAgNOjmZ2kFVP7LGqb",
    id: "6ft9PAgNOjmZ2kFVP7LGqb",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b96c21e15c091eb98a6c88a4",
    title: "Can't Take My Eyes off You",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-05-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7mwLlFNlWD4AOFoxPJTPwn",
    id: "7mwLlFNlWD4AOFoxPJTPwn",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273fc1bc1cf80c431c2bdbde601",
    title: "Speed Racer",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-08-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7KO4XNfwEKhTbSGo3O6qX5",
    id: "7KO4XNfwEKhTbSGo3O6qX5",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273280a001e43c93792dd1e27c7",
    title: "If You Know What's Right",
  },
  {
    artists: [
      {
        id: "5J81VungUjSVHxlPpTI9KG",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb57e304470606c0f284d6c748",
        name: "Mild High Club",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-08-26T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7DcJ6fEBb7BaKuYKTwiDxK",
    id: "7DcJ6fEBb7BaKuYKTwiDxK",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27396bc7d5bd0b6488de76598ab",
    title: "Homage",
  },
  {
    artists: [
      {
        id: "77mJc3M7ZT5oOVM7gNdXim",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb6e339cf31f00e472b1ddd1c5",
        name: "Her's",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-08-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3zjvduyGhyBKYCVHGn6E74",
    id: "3zjvduyGhyBKYCVHGn6E74",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273280a001e43c93792dd1e27c7",
    title: "Don't Think It Over",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6IRzBP4gVoV4D2zHmocoWy",
    id: "6IRzBP4gVoV4D2zHmocoWy",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bfa99afb5ef0d26d5064b23b",
    title: "Eternal Summer",
  },
  {
    artists: [
      {
        id: "0U7iI0Dk4Ojvi17nZboNO4",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb080c868c83bba9ba37f13639",
        name: "Vacations",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7IBzp33O4Hjr92wXtH3yQJ",
    id: "7IBzp33O4Hjr92wXtH3yQJ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2732eb4d117b70ea7ac2c24e316",
    title: "Honey",
  },
  {
    artists: [
      {
        id: "3uwAm6vQy7kWPS2bciKWx9",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb1b15c2ad299fdcf864a09742",
        name: "girl in red",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-11-21T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6IPwKM3fUUzlElbvKw2sKl",
    id: "6IPwKM3fUUzlElbvKw2sKl",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273d6839051c4760457e1a60b2a",
    title: "we fell in love in october",
  },
  {
    artists: [
      {
        id: "77SW9BnxLY8rJ0RciFqkHh",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdf0b5ac84376a0a4b2166816",
        name: "The Neighbourhood",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-12-11T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0VF7YLIxSQKyNiFL3X6MmN",
    id: "0VF7YLIxSQKyNiFL3X6MmN",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2733552d3f419afe41cf9b0bd0a",
    title: "Stargazing",
  },
  {
    artists: [
      {
        id: "3l0CmX0FuQjFxr8SK7Vqag",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4804c4a44c85afea1a72d1bd",
        name: "Clairo",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-08-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7B3z0ySL9Rr0XvZEAjWZzM",
    id: "7B3z0ySL9Rr0XvZEAjWZzM",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27333ccb60f9b2785ef691b2fbc",
    title: "Sofia",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-10-26T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1VGzxJnVQND7Cg5H5wGj14",
    id: "1VGzxJnVQND7Cg5H5wGj14",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27360ba1d6104d0475c7555a6b2",
    title: "YEAH RIGHT",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
      {
        id: "5fMUXHkw8R8eOP2RNVYEZX",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdf01727aa674ddefa777797a",
        name: "Diplo",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-09-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6Ww8GHdPCl8MqZBhPn4LKd",
    id: "6Ww8GHdPCl8MqZBhPn4LKd",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27353f6fa0d2589c6a7174f4b81",
    title: "Daylight",
  },
  {
    artists: [
      {
        id: "3l0CmX0FuQjFxr8SK7Vqag",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4804c4a44c85afea1a72d1bd",
        name: "Clairo",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-02-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3zksbXteOCeSusJ5Xltr3t",
    id: "3zksbXteOCeSusJ5Xltr3t",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2735d93417bde90e0bd951dab08",
    title: "Bubble Gum",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2022-11-04T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7zBscbZUCr4jEABrfV9g03",
    id: "7zBscbZUCr4jEABrfV9g03",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273eaac2a7955f5b8967991cacb",
    title: "Before The Day Is Over",
  },
  {
    artists: [
      {
        id: "3l0CmX0FuQjFxr8SK7Vqag",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4804c4a44c85afea1a72d1bd",
        name: "Clairo",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-08-04T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0KyAGiNGUytG5JLxJu4F6l",
    id: "0KyAGiNGUytG5JLxJu4F6l",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273efe812ae54f0698a32ccae14",
    title: "Pretty Girl",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-04-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0AFpOvLJG0x90I2aZlb6db",
    id: "0AFpOvLJG0x90I2aZlb6db",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b6d007e03bcf0712d7735bd7",
    title: "Run",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-10-26T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6rY5FAWxCdAGllYEOZMbjW",
    id: "6rY5FAWxCdAGllYEOZMbjW",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734cc52cd7a712842234e4fce2",
    title: "SLOW DANCING IN THE DARK",
  },
  {
    artists: [
      {
        id: "7pbDxGE6nQSZVfiFdq9lOL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb901ccc452604c427ef5f202f",
        name: "Rex Orange County",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-03-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7h2nmmoWDi2UpfYKLKWLYB",
    id: "7h2nmmoWDi2UpfYKLKWLYB",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273e89fffbc825d52c018a2357e",
    title: "Sunflower",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2022-06-10T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6xGruZOHLs39ZbVccQTuPZ",
    id: "6xGruZOHLs39ZbVccQTuPZ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27308596cc28b9f5b00bfe08ae7",
    title: "Glimpse of Us",
  },
  {
    artists: [
      {
        id: "77SW9BnxLY8rJ0RciFqkHh",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdf0b5ac84376a0a4b2166816",
        name: "The Neighbourhood",
      },
    ],
    audioPreviewUrl: null,
    date: "2020-09-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7IL8PSVwLOJxqYne6azxQv",
    id: "7IL8PSVwLOJxqYne6azxQv",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2731a721f3757e5b67f87e1acd3",
    title: "Pretty Boy",
  },
  {
    artists: [
      {
        id: "3Oim8XBPbznAa8Jj8QzNc8",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb92ec52fb43fbd4d2511a9d1d",
        name: "Cults",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-10-15T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2enPRFda84VE2wtI8c86Uf",
    id: "2enPRFda84VE2wtI8c86Uf",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273bb2c501e91fd02780cd332c6",
    title: "Always Forever",
  },
  {
    artists: [
      {
        id: "0U7iI0Dk4Ojvi17nZboNO4",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb080c868c83bba9ba37f13639",
        name: "Vacations",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1KIJclzEbNhSVw8tiHPWwE",
    id: "1KIJclzEbNhSVw8tiHPWwE",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2733fe10c957fc57e5dd7c1db24",
    title: "Young",
  },
  {
    artists: [
      {
        id: "3zmfs9cQwzJl575W1ZYXeT",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebfd30ebd7e80dad6b2383aab0",
        name: "Men I Trust",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-02-28T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/75IQVo8hqI1iwVZyvkN2VT",
    id: "75IQVo8hqI1iwVZyvkN2VT",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273deeb617204bc14f4ee87b057",
    title: "Show Me How",
  },
  {
    artists: [
      {
        id: "3XxNRirzbjfLdDli06zMaB",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb1693f731eacb1e3f294a120",
        name: "Eyedress",
      },
      {
        id: "34me8hAxavRmcDIwhxa3b7",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebd8f96530fb267e1248704004",
        name: "Dent May",
      },
    ],
    audioPreviewUrl: null,
    date: "2021-08-27T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6RiiSy9GzSwiyDEJDiMuKe",
    id: "6RiiSy9GzSwiyDEJDiMuKe",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27316f48ac1e989d7acc028e9cf",
    title: "Something About You",
  },
  {
    artists: [
      {
        id: "6eJa3zG1QZLRB3xgRuyxbm",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb70bbb7950edf20fc5847de6c",
        name: "Dayglow",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-11-14T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/61OJxhoY3Ix50rYVKo8zRK",
    id: "61OJxhoY3Ix50rYVKo8zRK",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2735160eaecb31b739ea1c2eaa5",
    title: "Can I Call You Tonight?",
  },
  {
    artists: [
      {
        id: "5GGJosGMs08YEmKTZJe1fL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc2bb10016e2e142f397f780c",
        name: "Suki Waterhouse",
      },
    ],
    audioPreviewUrl: null,
    date: "2022-08-18T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0j3mqDTK4Z6lvrLzFCUUz6",
    id: "0j3mqDTK4Z6lvrLzFCUUz6",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27343bff43a592efe047d2ab9ff",
    title: "Good Looking",
  },
  {
    artists: [
      {
        id: "3MZsBdqDrRTJihTHQrO6Dq",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb3edc15142a264f1c61c3bc3c",
        name: "Joji",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-02-14T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0baNzeUcPQnQSagpe8T0mD",
    id: "0baNzeUcPQnQSagpe8T0mD",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2738e947f66f6d4eeaa56a28767",
    title: "worldstar money (interlude)",
  },
  {
    artists: [
      {
        id: "027TpXKGwdXP7iwbjUSpV8",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb63c6c447c9c484c6e87d509",
        name: "The Walters",
      },
    ],
    audioPreviewUrl: null,
    date: "2014-11-28T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/4SqWKzw0CbA05TGszDgMlc",
    id: "4SqWKzw0CbA05TGszDgMlc",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739214ff0109a0e062f8a6cf0f",
    title: "I Love You So",
  },
  {
    artists: [
      {
        id: "57vWImR43h4CaDao012Ofp",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb2297f6d794be503fc5fd031f",
        name: "Steve Lacy",
      },
    ],
    audioPreviewUrl: null,
    date: "2017-02-20T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3EaJDYHA0KnX88JvDhL9oa",
    id: "3EaJDYHA0KnX88JvDhL9oa",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2733d2dfa42f771cd458b194979",
    title: "Dark Red",
  },
  {
    artists: [
      {
        id: "1AbJ2cmwK400LSvdvBL5Jc",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb9ef984201491d362210c467c",
        name: "Strawberry Guy",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-07-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0TZejo18HlJ86OrWNsXKnw",
    id: "0TZejo18HlJ86OrWNsXKnw",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734695126ef47156001851e95c",
    title: "Mrs Magic",
  },
  {
    artists: [
      {
        id: "0m5FakHKCQdA7UN0PIzMcL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4a0ff79c4f265a74b3037b22",
        name: "Current Joys",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-01-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6f9rEIGzSTgAJYJv9F7s3f",
    id: "6f9rEIGzSTgAJYJv9F7s3f",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27376f4bcce14d7a66001536c7e",
    title: "Blondie",
  },
  {
    artists: [
      {
        id: "77SW9BnxLY8rJ0RciFqkHh",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdf0b5ac84376a0a4b2166816",
        name: "The Neighbourhood",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-11-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7zwn1eykZtZ5LODrf7c0tS",
    id: "7zwn1eykZtZ5LODrf7c0tS",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739b6ac98a52f62d5cb473da40",
    title: "You Get Me So High",
  },
  {
    artists: [
      {
        id: "3XxNRirzbjfLdDli06zMaB",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb1693f731eacb1e3f294a120",
        name: "Eyedress",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-12-06T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1aXV8GrmQLvgoFtBPERP7E",
    id: "1aXV8GrmQLvgoFtBPERP7E",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734de4da55422167fcc47fba65",
    title: "Jealous",
  },
  {
    artists: [
      {
        id: "3Sz7ZnJQBIHsXLUSo0OQtM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc9aca5b6d4c528caf75e8a1d",
        name: "Mac DeMarco",
      },
    ],
    audioPreviewUrl: null,
    date: "2015-08-07T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2aaCNg42RA74s0EmHTBqS7",
    id: "2aaCNg42RA74s0EmHTBqS7",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b395acedffa5fa8e7696aea2",
    title: "No Other Heart",
  },
  {
    artists: [
      {
        id: "0m5FakHKCQdA7UN0PIzMcL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4a0ff79c4f265a74b3037b22",
        name: "Current Joys",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-03-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1JbbYSre3n6j2YlfHH31UL",
    id: "1JbbYSre3n6j2YlfHH31UL",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273df7a61e9fdf9fec7df7bd72a",
    title: "Fear",
  },
  {
    artists: [
      {
        id: "0p5axeJsbtTCXBrRVoKjwu",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb5aa228084150aad9199d2575",
        name: "The Drums",
      },
    ],
    audioPreviewUrl: null,
    date: "2011-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3VIJBrMpvimHEw5wtPh2wB",
    id: "3VIJBrMpvimHEw5wtPh2wB",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734c27d14a19e67dac23661031",
    title: "Money",
  },
  {
    artists: [
      {
        id: "0m5FakHKCQdA7UN0PIzMcL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4a0ff79c4f265a74b3037b22",
        name: "Current Joys",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-01-02T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1QYwn5SIJesFNStd2EqwGl",
    id: "1QYwn5SIJesFNStd2EqwGl",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27376f4bcce14d7a66001536c7e",
    title: "New Flesh",
  },
  {
    artists: [
      {
        id: "1AbJ2cmwK400LSvdvBL5Jc",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb9ef984201491d362210c467c",
        name: "Strawberry Guy",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-07-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5EJA7Rwkeuvm98CZg0XXNO",
    id: "5EJA7Rwkeuvm98CZg0XXNO",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273ba5c5d0971159a6e3299d78b",
    title: "What Would I Do?",
  },
  {
    artists: [
      {
        id: "2uYWxilOVlUdk4oV9DvwqK",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4bdb3888818637acb71c4a13",
        name: "Mitski",
      },
    ],
    audioPreviewUrl: null,
    date: "2023-09-15T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3vkCueOmm7xQDoJ17W1Pm3",
    id: "3vkCueOmm7xQDoJ17W1Pm3",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27334f21d3047d85440dfa37f10",
    title: "My Love Mine All Mine",
  },
  {
    artists: [
      {
        id: "7bu3H8JO7d0UbMoVzbo70s",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebdd427c765c409ec02dc3a868",
        name: "The Cure",
      },
    ],
    audioPreviewUrl: null,
    date: "1982-05-03T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7CQtaL6hGKn8BA23T1sWtV",
    id: "7CQtaL6hGKn8BA23T1sWtV",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273c5596132edcc1549be5c3ba5",
    title: "Cold",
  },
  {
    artists: [
      {
        id: "7Ln80lUS6He07XvHI8qqHH",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb7da39dea0a72f581535fb11f",
        name: "Arctic Monkeys",
      },
    ],
    audioPreviewUrl: null,
    date: "2007-04-22T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0BxE4FqsDD1Ot4YuBXwAPp",
    id: "0BxE4FqsDD1Ot4YuBXwAPp",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b1f8da74f225fa1225cdface",
    title: "505",
  },
  {
    artists: [
      {
        id: "67hb7towEyKvt5Z8Bx306c",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc806f3e714afa21861e20248",
        name: "Empire Of The Sun",
      },
    ],
    audioPreviewUrl: null,
    date: "2008-10-03T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3zEN0ii6s4DHHBpnTp3RP7",
    id: "3zEN0ii6s4DHHBpnTp3RP7",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273f3aa0e6ca22a382007f61e4d",
    title: "We Are The People",
  },
  {
    artists: [
      {
        id: "4Z8W4fKeB5YxbusRsdQVPb",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb4104fbd80f1f795728abbd59",
        name: "Radiohead",
      },
    ],
    audioPreviewUrl: null,
    date: "2007-12-28T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0YJ9FWWHn9EfnN0lHwbzvV",
    id: "0YJ9FWWHn9EfnN0lHwbzvV",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273de3c04b5fc750b68899b20a9",
    title: "Jigsaw Falling Into Place",
  },
  {
    artists: [
      {
        id: "1gl0S9pS0Zw0qfa14rDD3D",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb7fabcff4fe07270f07039355",
        name: "Surf Curse",
      },
    ],
    audioPreviewUrl: null,
    date: "2019-06-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2Lumsra3kuU61wXkEKzKaK",
    id: "2Lumsra3kuU61wXkEKzKaK",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273938fa1b1ee50acdc57396e2f",
    title: "Disco",
  },
  {
    artists: [
      {
        id: "0Ty63ceoRnnJKVEYP0VQpk",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb9fdb4dab484a9f12e347c216",
        name: "Sting",
      },
    ],
    audioPreviewUrl: null,
    date: "1993-03-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6CKoWCWAqEVWVjpeoJXyNH",
    id: "6CKoWCWAqEVWVjpeoJXyNH",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273653b110d9560eb1656f4c583",
    title: "Shape Of My Heart",
  },
  {
    artists: [
      {
        id: "3yY2gUcIsjMr8hjo51PoJ8",
        imageUrl: "https://i.scdn.co/image/481b980af463122013e4578c08fb8c5cbfaed1e9",
        name: "The Smiths",
      },
    ],
    audioPreviewUrl: null,
    date: "1986-06-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/0WQiDwKJclirSYG9v5tayI",
    id: "0WQiDwKJclirSYG9v5tayI",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273ada101c2e9e97feb8fae37a9",
    title: "There Is a Light That Never Goes Out - 2011 Remaster",
  },
  {
    artists: [
      {
        id: "3yY2gUcIsjMr8hjo51PoJ8",
        imageUrl: "https://i.scdn.co/image/481b980af463122013e4578c08fb8c5cbfaed1e9",
        name: "The Smiths",
      },
    ],
    audioPreviewUrl: null,
    date: "1984-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1xaTREM89RbIxkcjlpf4Uw",
    id: "1xaTREM89RbIxkcjlpf4Uw",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273786b44c75ebf915866523f5b",
    title: "Heaven Knows I'm Miserable Now - 2011 Remaster",
  },
  {
    artists: [
      {
        id: "5INjqkS1o8h1imAzPqGZBb",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebe412a782245eb20d9626c601",
        name: "Tame Impala",
      },
    ],
    audioPreviewUrl: null,
    date: "2015-07-17T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2X485T9Z5Ly0xyaghN73ed",
    id: "2X485T9Z5Ly0xyaghN73ed",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2739e1cfc756886ac782e363d79",
    title: "Let It Happen",
  },
  {
    artists: [
      {
        id: "67hb7towEyKvt5Z8Bx306c",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc806f3e714afa21861e20248",
        name: "Empire Of The Sun",
      },
    ],
    audioPreviewUrl: null,
    date: "2008-10-03T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5g7Qylrck8rh2lUgEWPQVS",
    id: "5g7Qylrck8rh2lUgEWPQVS",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273f3aa0e6ca22a382007f61e4d",
    title: "Standing On The Shore",
  },
  {
    artists: [
      {
        id: "67hb7towEyKvt5Z8Bx306c",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc806f3e714afa21861e20248",
        name: "Empire Of The Sun",
      },
    ],
    audioPreviewUrl: null,
    date: "2008-10-03T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/5r5cp9IpziiIsR6b93vcnQ",
    id: "5r5cp9IpziiIsR6b93vcnQ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273f3aa0e6ca22a382007f61e4d",
    title: "Walking On A Dream",
  },
  {
    artists: [
      {
        id: "0LcJLqbBmaGUft1e9Mm8HV",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb81a5ec3c9b4a6750440904d8",
        name: "ABBA",
      },
    ],
    audioPreviewUrl: null,
    date: "1980-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/4euAGZTszWPrriggYK0HG9",
    id: "4euAGZTszWPrriggYK0HG9",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2734d08fc99eff4ed52dfce91fa",
    title: "Lay All Your Love On Me",
  },
  {
    artists: [
      {
        id: "7dIpKWlEeAljA20vFJ82RD",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebeb7ac1ee8617118396fa8ec6",
        name: "Roar",
      },
    ],
    audioPreviewUrl: null,
    date: "2010-03-14T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/37l31PrCNsg8baUjarNAi9",
    id: "37l31PrCNsg8baUjarNAi9",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2737ffa4709d9debeacb9723a56",
    title: "I Can't Handle Change",
  },
  {
    artists: [
      {
        id: "3jF2ypAAgPGDrMya2J4sHM",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb59fecdf8bd6a96b4d750555e",
        name: "Valley Palace",
      },
    ],
    audioPreviewUrl: null,
    date: "2021-07-12T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7HXwmIISEI1CXfOxOQxNoT",
    id: "7HXwmIISEI1CXfOxOQxNoT",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27372f3b1cfec228917275e879a",
    title: "Friend",
  },
  {
    artists: [
      {
        id: "0wGzciem2JUvglxX6Hr3E9",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb7726940bb8be71087b99f5f9",
        name: "Hot Freaks",
      },
    ],
    audioPreviewUrl: null,
    date: "2013-06-14T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/1WfpubN51dq1UfrxpmrgKw",
    id: "1WfpubN51dq1UfrxpmrgKw",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27346f79301d42ddbfe8f28ef55",
    title: "Write Me Letters",
  },
  {
    artists: [
      {
        id: "5Kbx8AkkM7259YdQh4rTdX",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb8f96770ac3197f66edf5fe43",
        name: "A Beacon School",
      },
    ],
    audioPreviewUrl: null,
    date: "2018-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/3szUadejZOGpLb3FMdVPsf",
    id: "3szUadejZOGpLb3FMdVPsf",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b89f36b26ae81f4611b5d2df",
    title: "I Don't Believe It",
  },
  {
    artists: [
      {
        id: "56ZTgzPBDge0OvCGgMO3OY",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb3e38a46a56a423d8f741c09",
        name: "Beach House",
      },
    ],
    audioPreviewUrl: null,
    date: "2010-01-25T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2aydv0bsXbIZg3Sk2S6u86",
    id: "2aydv0bsXbIZg3Sk2S6u86",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273a9a2f4dbb6ce31157d2e4783",
    title: "Take Care",
  },
  {
    artists: [
      {
        id: "0CnHF3fzueVi59nz8fdwcl",
        imageUrl: "https://i.scdn.co/image/3f9436752f7276b9c468f0aed5dbbf2d9c95386f",
        name: "Chris Rainbow",
      },
    ],
    audioPreviewUrl: null,
    date: "1979-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6NKdgzbc4saTTaO0DkPAkJ",
    id: "6NKdgzbc4saTTaO0DkPAkJ",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27338da9fe40c158965ee7183cd",
    title: "Don't Take the Night Away",
  },
  {
    artists: [
      {
        id: "08GQAI4eElDnROBrJRGE0X",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc8752dd511cda8c31e9daee8",
        name: "Fleetwood Mac",
      },
    ],
    audioPreviewUrl: null,
    date: "1977-02-04T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/2w3ScXudq4aD3K5HFO5xvx",
    id: "2w3ScXudq4aD3K5HFO5xvx",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b27357df7ce0eac715cf70e519a7",
    title: "Gold Dust Woman - 2004 Remaster",
  },
  {
    artists: [
      {
        id: "0oSGxfWSnnOXhD2fKuz2Gy",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebb78f77c5583ae99472dd4a49",
        name: "David Bowie",
      },
    ],
    audioPreviewUrl: null,
    date: "1980-01-01T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/37CRPk0L5ZpfPeePEPwE0t",
    id: "37CRPk0L5ZpfPeePEPwE0t",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273b62b49cec67e610f6f3d1221",
    title: "Ashes to Ashes - 2017 Remaster",
  },
  {
    artists: [
      {
        id: "0XNa1vTidXlvJ2gHSsRi4A",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5eb69ecfa7557856564c968640d",
        name: "Franz Ferdinand",
      },
    ],
    audioPreviewUrl: null,
    date: "2004-02-16T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/20I8RduZC2PWMWTDCZuuAN",
    id: "20I8RduZC2PWMWTDCZuuAN",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273a5d1c06a8172d4861367953c",
    title: "Take Me Out",
  },
  {
    artists: [
      {
        id: "0NIPkIjTV8mB795yEIiPYL",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebfde4e7d59f6d8868e2ffdaf5",
        name: "Wallows",
      },
    ],
    audioPreviewUrl: null,
    date: "2024-05-24T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/7GXcuBE3Aiu8gUJjX8PSlV",
    id: "7GXcuBE3Aiu8gUJjX8PSlV",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b273249ebe9bf12368d022324d95",
    title: "Bad Dream",
  },
  {
    artists: [
      {
        id: "0epOFNiUfyON9EYx7Tpr6V",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebc3b137793230f4043feb0089",
        name: "The Strokes",
      },
    ],
    audioPreviewUrl: null,
    date: "2016-06-03T00:00:00.000Z",
    embedUrl: "https://open.spotify.com/embed/track/6y4ySPeb68KGoAi1dk130F",
    id: "6y4ySPeb68KGoAi1dk130F",
    thumbnailUrl: "https://i.scdn.co/image/ab67616d0000b2738509ba1ecd34e1d5410b9a22",
    title: "Oblivius",
  },
];
