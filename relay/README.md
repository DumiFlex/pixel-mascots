# The relay

Friends' mascots visit each other through this small server. It hands little messages from one app to the other: which mascot is there, what it wears, the name of whoever it belongs to, that it danced or showed an emoji, and which scene they all play now. Every app draws the rest by itself.

It keeps nothing. Who is there is only in its memory, and gone when it stops. It writes no codes and no addresses into its log, only how many are there, once an hour.

## What can go through

- A **friend code** is made from a secret that only one app has. There are no accounts and no passwords.
- Two people hear of each other only when **both** have the other one's code on their list.
- What a mascot does is one of a few fixed words, such as `snack` or `emoji:lul`. So there is no chat. The one text that gets through is the name somebody goes by, if they gave one: a single line of 24 letters at most, with nothing invisible in it. Only friends, whoever is asked to be one and whoever is in the same room get it. What you call your friends stays on your own computer.
- A room belongs to a host, who can send anybody home, and holds six mascots.
- [`src/words.js`](src/words.js) is the list of all that is let through, [`src/rooms.js`](src/rooms.js) who hears it.

## Staying together

- Every app has a **seat**. When its line breaks, the seat and its place in the room are kept for two minutes, and the others see it as away. The relay looks after every line each 15 seconds, so a dead one is found within 30.
- After a restart the relay knows nobody. Each app says in its hello which room it was in, and when host and guest both say so, they are together again.
- Somebody who sends too much isn't cut off: what is too much is dropped. Only a flood ends the line.
- A scene goes to everybody with one number for its luck and the **moment** it begins, half a second later, by the relay's clock. One scene in four seconds gets through, so two apps can't begin two at once. Whoever comes back within five seconds hears of the last one.
- What they do between two scenes isn't sent at all. Every app works it out from the room's number and the shared clock ([`player/room.js`](../player/room.js)), so it is the same everywhere and costs nothing.

## Putting it on a server

The stack holds two containers: the [website](../site/server), which also hands `/v1` and `/health` on to the relay, and the relay behind it.

With Portainer: **Stacks**, **Add stack**, **Repository**, this repository's address, the branch `refs/heads/main` and the compose path `relay/docker-compose.yml`. Then let your proxy hand a name of your own on to port 8787, with WebSockets allowed and a certificate. `https://<your name>/health` says `ok` when the relay works, and `node site/server/try.mjs https://<your name>` looks at the rest.

After a release, **Pull and redeploy** the stack: the website is in its image, so it doesn't change by itself.

| Variable  | What it does                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`    | The port on your server, 8787 if you don't say                                                                                            |
| `PROXIES` | How many proxies stand in front of the relay, 2 if you don't say: the website and one of yours. Behind Cloudflare's proxy as well it is 3 |
| `TAG`     | Which images: `latest`, or `dev` for what isn't released yet                                                                              |

## Working on it

```sh
cd relay
npm ci
npm test
PROXIES=0 npm start
```
