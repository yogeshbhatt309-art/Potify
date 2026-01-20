new Vue({
  el: "#app",
  data() {
    return {
      audio: null,
      circleLeft: null,
      barWidth: null,
      duration: null,
      currentTime: null,
      isTimerPlaying: false,
      tracks: [
                {
          name: "Panchii ",
          artist: "TALWIINDER, NDS",
          cover: "https://iili.io/fUYTOB4.jpg",
          source: "https://audio.jukehost.co.uk/clgCmOSiyEYWnWGJzK6ENF6JjAtH83fJ",
          url: "https://www.youtube.com/watch?v=TGpG56pg3UU",
          favorited: false
        },
        {
          name: "Nakhre",
          artist: "TALWIINDER, NDS",
          cover: "https://iili.io/fUYTWpn.jpg",
          source: "https://audio.jukehost.co.uk/pP5pqdOyeQEGCOU8eZqHhgF2Rum1WY6n",
          url: "https://www.youtube.com/watch?v=2S24-y0Ij3Y&ab_channel=BLACKPINK",
          favorited: false
        },
        {
          name: "Pal Pal with Talwiinder",
          artist: "Talwiinder, Afusic",
          cover: "https://iili.io/fU5yrue.jpg",
          source: "https://audio.jukehost.co.uk/ZC2jkO1CtGx4kbO4LOtzqH9gu06VLwbT",
          url: "https://youtu.be/AbkEmIgJMcU?si=PVWX11Zxrow-Cney",
          favorited: false
        },
        {
          name: "Haseen",
          artist: "TALWIINDER, NDS, RIPPY",
          cover: "https://iili.io/fUYThIs.jpg",
          source: "https://audio.jukehost.co.uk/Ta1c23SaWAKsCNJJoUDc6xBfsANlxTOz",
          url: "https://www.youtube.com/watch?v=IHNzOHi8sJs&ab_channel=BLACKPINK",
          favorited: false
        },

        {
          name: "Akhiyaan",
          artist: "TALWIINDER, NDS",
          cover: "https://iili.io/fUYTwQf.jpg",
          source: "https://audio.jukehost.co.uk/4PzXVGuvchyaRIKrC7Csf9mrc5UdfRQT",
          url: "https://www.youtube.com/watch?v=dyRsYk0LyA8&ab_channel=BLACKPINK",
          favorited: false
        },

        {
          name: "Kashni",
          artist: "TALWIINDER, NDS, SIMAR",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/25FFhFhbUgoDlIlFWHzuD0nigzq70doS",
          url: "https://www.youtube.com/watch?v=9pdj4iJD08s&ab_channel=BLACKPINK",
          favorited: false
        },
        {
          name: "TUNNEL VISION ",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/VAzHbwkeHvDkr2uowjVGIzMpSOpVlRtW",
          url: "https://www.youtube.com/watch?v=Amq-qlqbjYA&ab_channel=BLACKPINK",
          favorited: false
        },
        {
          name: "TERE BIN",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/xyz98zsaAu8qmbhzf4bAwjSle1SD9JKP",
          url: "https://www.youtube.com/watch?v=XsX3ATc3FbA&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "SAY SOMETHING",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/tP0E9fvbQPXUnGadLhekOWO0w9uhrFxD",
          url: "https://www.youtube.com/watch?v=gdZLi9oWNZg&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "SAJJNA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/JekjqRna0LZMpb9wl8fSz73zabSfiBI1",
          url: "https://www.youtube.com/watch?v=MBdVXkSdhwU&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "NEED",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/LiQRMmqhxMlhgmvE0RcSBQZNoKpYJ3mM",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "LUKAKE",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/fTZcxJM7g36gTyEqITHR4lPfHTuCjKvu",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "KEHRI DUNIYA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/1EUFsSkGosUTTMcKvuZnxtCfDUJfPtXg",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DIL DI GALL",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/fc8gX9mb6Et31JDERxwWOyZ4KXYpwB7S",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
         {
          name: "MERA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/GLHYArEBmNTr79s9lfpcC0cErm9MULDL",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
    {
          name: "TERA CHEHRA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/tAVajwtijsJwkwoGFiUtjGRIfYQi608W",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DIL WICH",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUYTjhG.jpg",
          source: "https://audio.jukehost.co.uk/S8ndoLIgGp0efe1ZoVliUt0sFn78dTZo",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "AGG BANKE",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUeksPn.jpg",
          source: "https://audio.jukehost.co.uk/Ji7zUeoQtj5fAa2lovtiwysRYXltQdQB",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
         {
          name: "AJA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekQFs.jpg",
          source: "https://audio.jukehost.co.uk/EfFxLLUB5HWUMuNn0tpEKjEWjHCYn9xu",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "JAAM",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekiMX.jpg",
          source: "https://audio.jukehost.co.uk/t9KQlDohPRgGtsS0Ubmbn8bdD1ihWudL",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "ANONYMOUS",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUek4tI.jpg",
          source: "https://audio.jukehost.co.uk/ybfzt5msJtwUU4LlEpCa0MOaVUH31la3",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "CONVERSATION",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekrwN.jpg",
          source: "https://audio.jukehost.co.uk/TYDpOvc1SYwDNM7EJmhrKmRfhjMGJAR6",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "KHOYA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekgup.jpg",
          source: "https://audio.jukehost.co.uk/fsR4KVDnPDiYHtQbhg3hbZuAOwq3c3kC",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "ANDAAZ",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekU9R.jpg",
          source: "https://audio.jukehost.co.uk/ZqKy3ZjviIbsWgiWpNn99ud2E6y4OPc1",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "HER",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekO6g.jpg",
          source: "https://audio.jukehost.co.uk/3JgEAUYKpliLq1UEPbUCrzPykmJffi4f",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "KHYAAL",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekNMF.jpg",
          source: "https://audio.jukehost.co.uk/4Uy4Mmch7CR0bq15SU5XhNFmeRS2q7W5",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "BACH KE",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekwn1.jpg",
          source: "https://audio.jukehost.co.uk/7kUvd4o1bW4ejvGXrtt2Sg4zq2IRmaWb",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "RAAZ",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekhZP.jpg",
          source: "https://audio.jukehost.co.uk/AFzbNIItbUVmb6OAZwf5r3wISO19tnXp",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "DEAL 2",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekXwB.jpg",
          source: "https://audio.jukehost.co.uk/gavruV5ztdqukdB7WRILF6EHQXKJeEK4",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "BE MINE",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekWuV.jpg",
          source: "https://audio.jukehost.co.uk/GIXY6Gm4p9mbnRXpNf6E31W6MkGjxlZ7",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "YOUR EYES",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekMyQ.jpg",
          source: "https://audio.jukehost.co.uk/KOGJWLpVS7VhIR3cvVRua7NzXwx49pTh",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "TERE JEHA",
          artist: "Talwiinder",
          cover: "https://iili.io/fggE7ee.jpg",
          source: "https://audio.jukehost.co.uk/Z7GzBo2ipX5LWvIyRNtD6oT8s0bTuttm",
          url: "",
          favorited: false
        },
        {
          name: "TERA SAATH",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEYmu.jpg",
          source: "https://audio.jukehost.co.uk/b9PoxneT5iEVkCFNQ5qkVJi8bOiK7cyS",
          url: "",
          favorited: false
        },
        {
          name: "DND",
          artist: "Talwiinder x Realboss",
          cover: "https://iili.io/fggE0Lx.jpg",
          source: "https://audio.jukehost.co.uk/PnFLEQpAJDSYKu7lHLDE9dqi9Xi6BcK6",
          url: "",
          favorited: false
        },
        {
          name: "HIGH ON ME",
          artist: "Talwiinder x Honey Singh",
          cover: "https://iili.io/fggEMrB.jpg",
          source: "https://audio.jukehost.co.uk/vpO4iBTnBrM5AQ7DCzec2whOXh0hQHl3",
          url: "",
          favorited: false
        },
        {
          name: "TERA NAAM",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEX71.jpg",
          source: "https://audio.jukehost.co.uk/XWU2oL7tgJ4FFrMgxYgUP0ECPhzPEj9f",
          url: "",
          favorited: false
        },
        {
          name: "DILA",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEEqQ.jpg",
          source: "https://audio.jukehost.co.uk/rjKd4ov2VQovxoOl6brrugQD0e1GBTHk",
          url: "",
          favorited: false
        },
        {
          name: "TENU ZYADA MOHABBAT",
          artist: "Talwiinder",
          cover: "https://iili.io/fggElXj.jpg",
          source: "https://audio.jukehost.co.uk/3ROt3MlMAC2DZ832GTOdDyGydImHgsDN",
          url: "",
          favorited: false
        },
        {
          name: "HASEEN REMIX",
          artist: "Talwiinder x Simar x NDS x Rippy",
          cover: "https://iili.io/fggQH9S.jpg",
          source: "https://audio.jukehost.co.uk/QfFBzLlAsruKQUll4523MPBsI3OPLRw7",
          url: "",
          favorited: false
        },
       {
          name: "HAAL",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUek13b.jpg",
          source: "https://audio.jukehost.co.uk/lFwj7mpPTPOn2gVPi4I3ceK7ndWvwZh9",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "NASHA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekG8x.jpg",
          source: "https://audio.jukehost.co.uk/IuZxjMVzO7HZA62VRmVZmzdqg9JhrQz2",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
       {
          name: "MIDNIGHT DRIVE",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekEaj.jpg",
          source: "https://audio.jukehost.co.uk/9bQNhKcQ4HqAin05a2vEn2yWEicjfkYe",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
    {
          name: "KAATILANA",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekvcJ.jpg",
          source: "https://audio.jukehost.co.uk/SPAfDs70rIYcRydDRoAGNxRtHEdyIykw",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
    {
          name: "KAALIYAAN RAATAN",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUek88v.jpg",
          source: "https://audio.jukehost.co.uk/0Oa2uVhtf8bo38t70lm1WMSFwYhyTOIj",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
          {
          name: "MISS ME WITH THAT",
          artist: "TALWIINDER NDS",
          cover: "https://iili.io/fUekkFa.jpg",
          source: "https://audio.jukehost.co.uk/m7nI2AqRMWVC9EVvybAnnOzgS6kZ4xoA",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DIAMOND",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEqen.jpg",
          source: "https://audio.jukehost.co.uk/hDblsreuMBdleJDhjV7Bz8QDeQXj6Zah",
          url: "",
          favorited: false
        },
        {
          name: "WISHES",
          artist: "Talwiinder x Hasan Raheem",
          cover: "https://iili.io/fggEf5X.jpg",
          source: "https://audio.jukehost.co.uk/3JyH4WpWg5CHT3JntkYWFoFeEQvOfGYB",
          url: "",
          favorited: false
        },
        {
          name: "JAQEEN",
          artist: "Talwiinder x Rish",
          cover: "https://iili.io/fggE20N.jpg",
          source: "https://audio.jukehost.co.uk/v8CfVX4PXZA6GagvItvYfey3XKzfitUw",
          url: "",
          favorited: false
        },
        {
          name: "TOGETHER (Prod. by Retro Blxxd)",
          artist: "TALWIINDER",
          cover: "https://iili.io/fgYn0qg.jpg",
          source: "https://audio.jukehost.co.uk/7ZNQGGraQgj2nPYLM584VVpTeiZICxWz",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "FOCUS",
          artist: "Talwiinder x Mxdxnght x Hasu",
          cover: "https://iili.io/fggmtV9.jpg",
          source: "https://audio.jukehost.co.uk/3NHRJGcmOkVCkBZVZoH2vKEW658bHzOK",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "PAJ NA",
          artist: "Kidjaywest‬ x Talwiinder x Sneh",
          cover: "https://iili.io/fgYncLF.jpg",
          source: "https://audio.jukehost.co.uk/gw5Ymr0qrmlkColYFMrR5qzNhF36ewFA",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "SAJJNA",
          artist: "Talwiinder x Hasu x Sneh",
          cover: "https://iili.io/fgYnaX1.jpg",
          source: "https://audio.jukehost.co.uk/0bwTChDXIi2wjGeyrwDzbMKQRI1p0xtd",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "BAARISH DA MAUSAM",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnYzP.jpg",
          source: "https://audio.jukehost.co.uk/9hKb2zDt03T5jsDpUsuB7E7KpUchNOi4",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "TELL ME",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYn5mB.jpg",
          source: "https://audio.jukehost.co.uk/sfcS3uE5HBK27JFoMqLgo1woUuUjKWE8",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "PHIR MOHABBAT",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnudx.jpg",
          source: "https://audio.jukehost.co.uk/6kvCWFqNOfR6O5jw8jxM7AEeFbWBkLFK",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "SAMAJH NA AAVE",
          artist: "Talwiinder x Sneh",
          cover: "https://iili.io/fgYnIgj.jpg",
          source: "https://audio.jukehost.co.uk/YOl7jtMMVpRbIxri0D2ogfJnQrdUfnrV",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "KITAAB (Prod. VISION)",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnz0b.jpg",
          source: "https://audio.jukehost.co.uk/nhTzF6HhKOdQoc4Cz7NrXGOsxBLEaaTw",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: " FLY AWAY (Prod. Retro Blxxd)",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnnse.jpg",
          source: "https://audio.jukehost.co.uk/TyHWTxIwYN4Q7uQ5Bblyw0RIloM1vxYB",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: " LOOK AT THEM (Prod. Masand Music)",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnBz7.jpg",
          source: "https://audio.jukehost.co.uk/P6Fu6ozX9csrmlazIiC5MXpWrWotCqU0",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "PHIR BHI (COVER)",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnfbS.jpg",
          source: "https://audio.jukehost.co.uk/sEQjWIe36OQKDvzIg1AKkFlnXDG270l0",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: " KAMMO JI ",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnKe2.jpg",
          source: "https://audio.jukehost.co.uk/f6gXJAZWWq4VQh0O2UisZLEs18dEK42I",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "YAAD",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnF5l.jpg",
          source: "https://audio.jukehost.co.uk/f7EFL6RqvH9SPUhPlMR9WpM9meVXi3ae",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "GALLAN 4",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYn3J4.jpg",
          source: "https://audio.jukehost.co.uk/McFc3spSPhxO1ZmhTBQ1kT6RpMv9x6UU",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "SAVE ME",
          artist: "Talwiinder",
          cover: "https://iili.io/fgf1DWG.jpg",
          source: "https://audio.jukehost.co.uk/EIQYDv72u8HWOZ24Do9sDuRgoaXMVA7t",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DON'T CARE",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYndgf.jpg",
          source: "https://audio.jukehost.co.uk/E0N1TcHXGQ6XADtVFdHIRZtPaG1OoYtU",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "TIME",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnJ0G.jpg",
          source: "https://audio.jukehost.co.uk/H8mMw5LVmpVVDETKtIJaVlCFdCiqTBX8",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "GAAH",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYnHfs.jpg",
          source: "https://audio.jukehost.co.uk/Jc99Nx9z5WgoqEQhS32Jyp9JG74vKRmn",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "PAANI DIYAN CHALLAN",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCysn.jpg",
          source: "https://audio.jukehost.co.uk/S9N14bb5uEJrR3j0bNlsihT53Gp8ht7f",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DIL TE DIMAAG",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCpWX.jpg",
          source: "https://audio.jukehost.co.uk/PWEZMMrq1jYbsJJ1tzX1pUyeXuix33I4",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DIL MERA",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCsUv.jpg",
          source: "https://audio.jukehost.co.uk/kvMRwLteHC7BPCjsYey1XEOZi2AoLZE8",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "JAAN",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCDbI.jpg",
          source: "https://audio.jukehost.co.uk/7XwrSjg66ljjkGkwt7FdJhU2h7QTZY1Z",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "TENU LAGGA",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCQJR.jpg",
          source: "https://audio.jukehost.co.uk/ogfS2dK8NJ8exONdF84dlSe9iLRy3n1u",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "JOR",
          artist: "Talwiinder",
          cover: "https://iili.io/fgYCDbI.jpg",
          source: "https://audio.jukehost.co.uk/gV3WtNmSLGzQ2RSj8eKARIvHY71Gcqiz",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "AKHIYAAN",
          artist: "Talwiinder",
          cover: "https://iili.io/fgckAhJ.jpg",
          source: "https://audio.jukehost.co.uk/ZckUu3yOznf83RFArxAfBS8L2ExfUA0X",
          url: "https://www.youtube.com/watch?v=WMweEpGlu_U&ab_channel=HYBELABELS",
          favorited: false
        },
        {
          name: "DHUNDHLA",
          artist: "Talwiinder",
          cover: "https://iili.io/fggE9Wv.jpg",
          source: "https://audio.jukehost.co.uk/RbgSXqrKS2rwipkQmwOgE9ZTLIPVCGIx",
          url: "",
          favorited: false
        },
        {
          name: "UNFORGETTABLE",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEBbs.jpg",
          source: "https://audio.jukehost.co.uk/UJlnlVEKyDLc90QPyWv2JFib8fwJoDMM",
          url: "",
          favorited: false
        },
        {
          name: "THE WAY YOU LOOK",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEoXf.jpg",
          source: "https://audio.jukehost.co.uk/9jvOG7WA8v44OJJE81xpENwpdMi85EmI",
          url: "",
          favorited: false
        },
        {
          name: "FUNK SONG",
          artist: "Talwiinder",
          cover: "https://iili.io/fggExs4.jpg",
          source: "https://audio.jukehost.co.uk/9dBMhRirXQQlDoRvxzvZxd6aTLVpM3Ks",
          url: "",
          favorited: false
        },
        {
          name: "YOU",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEIql.jpg",
          source: "https://audio.jukehost.co.uk/rwOgIdF8JkWgnVdxoQqC12Cztt71SaxV",
          url: "",
          favorited: false
        },
        {
          name: "TU",
          artist: "Talwiinder",
          cover: "https://iili.io/fggET12.jpg",
          source: "https://audio.jukehost.co.uk/OWPRNVsRUAKUhMY5ZePBQlCaUHbT60LJ",
          url: "",
          favorited: false
        },
        {
          name: "SWEET TALK",
          artist: "Talwiinder",
          cover: "https://iili.io/fggEugS.jpg",
          source: "https://audio.jukehost.co.uk/GFrIOSHFROEPSd2UJoxNM2kdDP0bt5vV",
          url: "",
          favorited: false
        },
        {
          name: "SOMEONE LIKE ME",
          artist: "Talwiinder",
          cover: "https://iili.io/fggERd7.jpg",
          source: "https://audio.jukehost.co.uk/k7gkdVz1XWhSraAew3CW2nTh6vXkP453",
          url: "",
          favorited: false
        },
        {
          name: "SACHAY LOKI",
          artist: "Talwiinder",
          cover: "https://iili.io/fggE579.jpg",
          source: "https://audio.jukehost.co.uk/PobpRkBTaJgOwUwbvR6fQRBk9mu03tX8",
          url: "",
          favorited: false
        }
      ],
      currentTrack: null,
      currentTrackIndex: 0,
      transitionName: null
    };
  },
  methods: {
    play() {
      if (this.audio.paused) {
        this.audio.play();
        this.isTimerPlaying = true;
      } else {
        this.audio.pause();
        this.isTimerPlaying = false;
      }
    },
    generateTime() {
      let width = (100 / this.audio.duration) * this.audio.currentTime;
      this.barWidth = width + "%";
      this.circleLeft = width + "%";
      let durmin = Math.floor(this.audio.duration / 60);
      let dursec = Math.floor(this.audio.duration - durmin * 60);
      let curmin = Math.floor(this.audio.currentTime / 60);
      let cursec = Math.floor(this.audio.currentTime - curmin * 60);
      if (durmin < 10) {
        durmin = "0" + durmin;
      }
      if (dursec < 10) {
        dursec = "0" + dursec;
      }
      if (curmin < 10) {
        curmin = "0" + curmin;
      }
      if (cursec < 10) {
        cursec = "0" + cursec;
      }
      this.duration = durmin + ":" + dursec;
      this.currentTime = curmin + ":" + cursec;
    },
    updateBar(x) {
      let progress = this.$refs.progress;
      let maxduration = this.audio.duration;
      let position = x - progress.offsetLeft;
      let percentage = (100 * position) / progress.offsetWidth;
      if (percentage > 100) {
        percentage = 100;
      }
      if (percentage < 0) {
        percentage = 0;
      }
      this.barWidth = percentage + "%";
      this.circleLeft = percentage + "%";
      this.audio.currentTime = (maxduration * percentage) / 100;
      this.audio.play();
    },
    clickProgress(e) {
      this.isTimerPlaying = true;
      this.audio.pause();
      this.updateBar(e.pageX);
    },
    prevTrack() {
      this.transitionName = "scale-in";
      this.isShowCover = false;
      if (this.currentTrackIndex > 0) {
        this.currentTrackIndex--;
      } else {
        this.currentTrackIndex = this.tracks.length - 1;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    nextTrack() {
      this.transitionName = "scale-out";
      this.isShowCover = false;
      if (this.currentTrackIndex < this.tracks.length - 1) {
        this.currentTrackIndex++;
      } else {
        this.currentTrackIndex = 0;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    resetPlayer() {
      this.barWidth = 0;
      this.circleLeft = 0;
      this.audio.currentTime = 0;
      this.audio.src = this.currentTrack.source;
      setTimeout(() => {
        if(this.isTimerPlaying) {
          this.audio.play();
        } else {
          this.audio.pause();
        }
      }, 300);
    },
    favorite() {
      this.tracks[this.currentTrackIndex].favorited = !this.tracks[
        this.currentTrackIndex
      ].favorited;
    }
  },
  created() {
    let vm = this;
    this.currentTrack = this.tracks[0];
    this.audio = new Audio();
    this.audio.src = this.currentTrack.source;
    this.audio.ontimeupdate = function() {
      vm.generateTime();
    };
    this.audio.onloadedmetadata = function() {
      vm.generateTime();
    };
    this.audio.onended = function() {
      vm.nextTrack();
      this.isTimerPlaying = true;
    };

    // this is optional (for preload covers)
    for (let index = 0; index < this.tracks.length; index++) {
      const element = this.tracks[index];
      let link = document.createElement('link');
      link.rel = "prefetch";
      link.href = element.cover;
      link.as = "image"
      document.head.appendChild(link)
    }
  }
});
