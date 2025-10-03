# Rate Your Songs - a music rating webside

A web page for finding, browsing and reviewing all kinds of music. It uses the spotify API to allow user's to input the song link directly from spotify in their review. This makes it so the user doesn't have to find the song they just listened to, and increased the user experience. In addition this means that you can browse and review all songs that are on spotify.

The page is available at `http://it2810-29.idi.ntnu.no/project2` if you're on NTNU network.

If you want to run the page locally, you can follow these steps:

Clone the repository:

```bash
git clone https://git.ntnu.no/IT2810-H25/T29-Project-2.git
cd T29-Project-2
```

Install dependensies: `npm install`

And deploy using: `npm run dev`

## Choices

For the first delivery we have decided to focus on setting up the GraphQL api, aswell as starting to form the general layout as the page. The final page will have a list based presentation for songs and reviews, with the possibility at reading more details about one specific song/review. User generated reviews are added when user writes a review with the spotify link.

We have decided to use tailwind-css for styling of the webside. We find that this helps with keeping a clean file structure, as well being nice for readability. A major upside is how easy it is to use. We also use premade components downloaded for tailwind UI, so we can avoid rewriting components that already exist.

## Use of AI

In this project most of the code was written manually by each member, often with help from AI to suggest how features could be implemented. AI was also used to helped with general bug fixing. Some of Tailwind css is written with AI.
