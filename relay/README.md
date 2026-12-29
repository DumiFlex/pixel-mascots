# The relay

Friends' mascots visit each other through this small server. It hands little messages from one app to the other: which mascot is there, what it wears, that it danced or showed an emoji, and which scene they all play now. Every app draws the rest by itself.

It keeps nothing. Who is there is only in its memory, and gone when it stops. It writes no codes and no addresses into its log, only how many are there, once an hour.

## What can go through

- A **friend code** is made from a secret that only one app has. There are no accounts and no passwords.
- Two people hear of each other only when **both** have the other one's code on their list.
- What a mascot does is one of a few fixed words, such as `snack` or `emoji:lul`. A text can't get through, so there is no chat, and names stay on your own computer.
- A room belongs to a host, who can send anybody home, and holds six mascots.
- [`src/words.js`](src/words.js) is the list of all that is let through, [`src/rooms.js`](src/rooms.js) who hears it.

## Putting it on a server

With Portainer: **Stacks**, **Add stack**, **Repository**, this repository's address, the branch `refs/heads/main` and the compose path `relay/docker-compose.yml`. Then let your proxy hand a name of your own on to port 8787, with WebSockets allowed and a certificate. `https://<your name>/health` says `ok` when it works.

| Variable  | What it does                                                                                             |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `PORT`    | The port on your server, 8787 if you don't say                                                           |
| `PROXIES` | How many proxies of your own stand in front of it, 1 if you don't say. With 0 it takes the address as is |
| `TAG`     | Which image: `latest`, or `dev` for what isn't released yet                                              |

## Working on it

```sh
cd relay
npm ci
npm test
PROXIES=0 npm start
```
