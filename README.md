
# Samarth Joshi’s portfolio

Run `npm ci` and `npm run dev` for local development. Use `npm run lint`, `npm run build` and `npm run preview` to check a production build.

## Updating content

Edit [data.js](src/data/data.js) to change the profile, experience, education and projects. Each project ID becomes a permanent path under `/projects/`. Vercel serves the app at those paths through [vercel.json](vercel.json).

- Set `image` to a screenshot path under `/images/` and add an `imageAlt` description. A screenshot takes priority over the illustrative `cover` photo.
- Add `githubUrl` and `liveDemo` only when a public HTTPS address is available.
- Add published articles with a title, URL (`url`) and date to `articles` to show the Engineering Journal.
- The email action opens the visitor’s email app. The copy button uses the Clipboard API over HTTPS or localhost.

## Project imagery

The [Lodge Booking](https://lodge-booking-qkq3.vercel.app/) image is a capture of the running app. The other covers use three illustrative photos from Unsplash, [camera](https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1240&q=83&fit=crop&fm=jpg), [servers](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1240&q=83&fit=crop&fm=jpg) and [team](https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1240&q=83&fit=crop&fm=jpg).
