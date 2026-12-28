/* Made by tools/badges.mjs from the drawings there; don't edit by hand. icons.js turns it into pictures. */
export const COLOURS = {
  k: '#1b1524',
  w: '#ffffff',
  W: '#cdd5ea',
  h: '#969fbd',
  H: '#626a8c',
  j: '#3b3f5c',
  r: '#ee4f55',
  R: '#b02c46',
  q: '#ff9fb6',
  Q: '#dd6a90',
  o: '#ff9440',
  O: '#cc5e28',
  y: '#ffd552',
  Y: '#dc9a2a',
  c: '#fff3c8',
  n: '#5cc873',
  N: '#2f8a58',
  l: '#b8ec78',
  b: '#4fa2f3',
  B: '#2d66c0',
  a: '#aee6ff',
  v: '#a07cf4',
  V: '#6545b6',
  u: '#d9c6ff',
  m: '#b0703e',
  M: '#71422b',
  t: '#e8ba80',
  z: '#4a4558',
  Z: '#6b6678',
};
/* what is behind the picture in the middle of a medal */
export const ENAMEL = {
  finds: '#7a4fc0',
  food: '#c4574a',
  play: '#2f8a86',
  work: '#3f5fa8',
  together: '#b0508a',
  grown: '#7a3550',
  cobble: '#5f468a',
  rollo: '#2f7a4c',
  bruno: '#8f5a36',
  gus: '#a04a60',
  moby: '#1f6d94',
  brick: '#7d5f43',
  nimbo: '#3f4c94',
  nook: '#55525e',
};
/* runs of one colour, from the top left, row by row: '12.3k' is twelve empty pixels and three dark ones. In front of it
   the enamel, and '*' when it is gold wherever nobody says what metal it is */
export const ICONS = {
  shared: {
    'first-secret':
      'finds 111.2k29.k2yk28.k2yk24.4k4y4k19.k12yk19.k2yc6yYk21.kyc5yYk22.k6y2Yk22.k3y2Y2yYk21.k2yY4k2Yyk21.3k4.3k56.k4.k25.kqk2.kqk21.k.k3q2k3qk.k17.kqk5qk3qQkQk16.k11q3Qk16.k11w3Wk16.k11w3Wk17.k9q3Qk18.k12vk19.k6q4Qk21.k5q3Qk23.2k4q2k26.4k',
    'half-secrets':
      'finds 140.5k25.2k5y2k21.2k9y2k18.k4y3a6yk16.k3y7ab4yk15.k2y4a3k2ab3yk14.k3y3akq2Qka2b3yk13.k2y3ak2q3Qka2byYk12.k3y2ak3q4Qk2b3yk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3q4Qk2b2yYk11.k3ybak3q4Qk2b2yYk12.k2y2bk7vk2byYk13.k3y2bk2q3Qk2b2yYk14.k3y2bkq2Qk2b2yYk15.k4y2b3k2b2y2Yk16.k11y2Ykmk16.2kyY5y2Y2kM2mk17.2ky4Y2k2.kM2mk18.5k5.kM2mk28.kM2mk28.kMmk29.2k',
    'all-secrets':
      'finds *110.4k25.3k4m3k21.k10mk19.k12mk17.k4m6k4mk15.k4m3k2y3k4mk14.km4k4y2Y4kmk13.kmk3qky2c3Yk3bkmk12.2kqwqk2y2c4Yk3b2k12.2kq2wk2y2c4Yk3b2k12.2kq2wk4y4Yk4bk12.2kq2wk4y4Yk4bk12.2k3vk4y4Yk4lk12.20k11.k20ck10.k20ck11.k14t4mk12.k2tm3tm3tm3t4mk12.k13t5mk13.k3tm3tm3t5mk14.k12t4mk14.k2tm3tm3tmt4mk15.k10t4mk16.k10t4mk17.14k',
    'fed-1':
      'food 173.4k9.t15.3k4tk23.k8tk5.t15.k10tk19.kt3c7tk18.kt5c7tk6.t9.k2t5c7t2k15.k2t5c4tzM3t3k12.k3t3c5t2M5tmk10.k6tzM11t2mk9.k6t2M11t2mk9.k17tzM2mk9.k17t2M2mk9.k3tzM7tzM4t3mk10.k2t2M7t2M4t2mk11.k16t3mk11.k6tzM8t3mk12.k5t2M7t3mk14.k11t4mk16.kt2m5t5mk18.kt10mk20.3k5m3k24.5k',
    'fed-50':
      'food 110.4k26.2k4w2k23.k8wk21.k10wk18.3k10w3k15.k16w2k12.k19wk10.k17w2Wwk10.k15w5Wwk8.k16w6Wk9.k15w6Wk9.k6wW3wW2w7Wk11.k5wW3wW2w7Wk12.k4wW3wW2w5W2k14.2k2wW3wW2w3W2k17.k2wW3wW2w3Wk18.k9w3Wk18.k12qk18.k9r3Rk18.k9r3Rk18.k9r3Rk18.k9r3Rk19.12k',
    menu: 'food 174.4k27.k3yYk26.k3yYk26.k3yYk24.2k4W2h2k21.k8W2hk19.k3w7W2hk17.kW3w8W2hk15.kW5w8W2hk14.kW5w8W2hk13.k2W5w8W3hk12.k2W5w9W2hk12.k3W3w10W2hk11.k4W3w10W3hk10.k20hk9.24k7.ky8c6y9Yk6.k15y9Yk6.k15y9Yk7.24k46.12W',
    things:
      'play 105.3k27.2k3r2k6.k17.k7rk4.kyk16.kr2q4rk3.k2yk15.k2r2q5r4k3y3k12.k8rk10yk11.k9rk2yc4yYk13.k7rk.k5yYk14.k7rk.k5yYk15.2k3r2k.k3y2Y2yYk16.kWk3.kyY4k2Yk16.kWk4.2k4.2k13.22k8.2k2ck16Mk2t2k5.k5ck15Mk4tk5.k4ck4t4c2t4mk5tk5.k5ck3t4c2t4mk4tk7.k4ck3t4c2t3mk5tk7.k2c2k4t4c2t4m2k2tk9.2k12t6m2k11.k12t6mk12.k12t6mk12.k12t6mk12.k12t6mk13.18k',
    'tap-100':
      'play 118.2k28.2k2q2k15.y9.k6qk15.y6.2k5qwqk15.y5.k6qwQ2qk15.y3.k6qw4Qk18.k7qw4Qk9.y7.k7qw4Qqk10.2y4.k7qw5Qk13.y3.k6qw6Qk16.k6qw4Q3k17.3k4qw6Qk16.k6qw6Qk11.5y.k5qw6Qk18.k4qwq3Q2kQk18.kqk2qw6Qk20.k2qwq5Qk21.2kqw4Q2k22.khkq2Q2k4.y18.kh5k7.2y16.khk13.y14.khk6.y21.khk8.y19.khk9.y18.khk11.y18.k',
    'play-10':
      'play 175.7k24.kn2w4rk21.2k2n2w5r2k18.kn2w2nw7rk17.k4wnw7rk16.kn4wnw8rk14.k3n2w3n9rk13.kw7n7r2wk13.k4w3n3w2r5wk13.k4w3b3wy6wk13.k7b3w5y2wk13.k8b9yk13.k8bw8yk10.2c2.k6b2w7yk8.3c5.k5b2w6yk17.k4b3w5yYk15.c2.2k2b3w4y2k15.c5.k5wyYk15.2c7.7k15.c38.c30.c30.c',
    'wake-10':
      'play 110.4k22.4k.k4hk.4k15.k4y2k4h2k4yk13.ky2c3y2k2h2k6yk11.ky4c2y6k7yk10.k2y2cy2k6r2ky3Yyk10.k4yk10rk3Yyk11.k2yk4rw2hw4rk2Yk13.2k3r8w3r2k14.k3r4w2k4wrRrk14.k2r5w2k3wWwrRk13.k3r5w2k4wWr2Rk12.k2r6w2k4w2W2Rk12.k2rh5w5kwWhWRk12.k2rh5w5kwWhWRk12.k2r12w3WRk12.k3r10w4WRk13.k2r9w5Wk14.k3rwW5w5WRk15.k3rw9WRk17.krR2rW2h4WRk17.khkr3R5WRkhk15.khk.2k6R2k.khk14.khk3.6k3.khk13.khk14.khk13.k16.k',
    wardrobe:
      'play *47.2k28.2k2W2k25.k2W2k2Wk25.2k2.kWk27.2k2Wk26.k2W2k27.4k25.3k4W3k20.2kakW4kWka2k17.k3ba6ka3Bk14.2k5b6a5B2k10.2k13b7B2k7.k15b9Bk5.k16b10Bk5.k15b9Bk6.k5ba9b9Bk7.k4ba9b8Bk8.k4ba9b8Bk9.k2bka9b4Bk2Bk11.3k10y4Y3k14.k10y4Yk16.k10y4Yk16.ka9b4Bk16.ka9b4Bk16.ka9b4Bk16.k10b4Bk17.14k',
    coins:
      'play 109.6k25.k6yk23.k8yk3.c17.k4c6yk.cwc15.ky2c4Y3y2Yk.c16.k2y2cy2Y4yYk17.k6y2Y4y2Yk16.k6y2Y4y2Yk16.k6y2Y4y2Yk17.k5y2Y3y2Yk18.k5y2Y2y3Yk19.k7y3Yk21.k8Yk23.k6Yk25.14k21.k4c6yk20.k10yk9.10k.k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk9.10k2.10k',
    'crew-5':
      'work 207.2k28.2k2y2k25.k6yk20.4k8y4k15.k3nk2yk2yk2yk3bk13.k4nk2yk2yk2yk4bk11.k5nk2yk2yk2yk5bk10.k2nkn2k3y2R3y2kbk2bk10.k2nkn2k8y2kbk2bk10.k4n3k6y3k4bk10.k2n2k3rk4yk3v2k2bk10.knk6rk2yk6vkbk10.knk6rR2k7vkbk10.2k2rk2rkrR2k2vk2vkvV2k11.k2rk2rkrR2k2vk2vkvVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk13.8k2.8k',
    'answers-100':
      'work 141.13k18.k13bk16.k15bk15.k12b3Bk15.k12b3Bk10.13k5b3Bk9.k13wk4b3Bk8.k15wk3b3Bk8.k15wk3b3Bk8.k10wn4wk3b3Bk8.k9wnN4wk3b3Bk8.k4wn3wnNn4wk3b3Bk8.k4wNnwnNn5wk3b3Bk8.k4wnNnNn6wk3b2Bk9.k5wnNn7wk3b2Bk9.k6wn8w2k2b2Bk9.k15wk.2k2Bk9.kw13Wwk3.kBk10.k13Wk5.k12.k5w7k19.k4wk26.k2w2k27.kwk30.k',
    'days-7':
      'work 138.2k8.2k19.k2hk6.k2hk18.k2hk6.k2hk15.4k2h8k2h4k11.k3qk2hk6qk2hk3qk10.k3rk2hk6rk2hk3rk10.k3rk2hk6rk2hk3rk10.k4r2k8r2k4rk10.k20rk10.k18w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k18w2Wk10.k3w2rw2r8wnw2Wk10.k3w2rw2r7wnNw2Wk10.k14wnN2w2Wk10.k3w2r4wn3wnN3w2Wk10.k3w2r4wNnwnN4w2Wk10.k10wNnN5w2Wk10.k11wN6w2Wk10.k20Wk10.k20Wk11.20k',
    grown:
      'grown *138.12k16.4k9y3Y4k11.k3yky2c6y3Yk3yk10.k3yky2c6y3Yk3yk10.k3yky2c2y2w2y3Yk3yk10.k2y2ky2c6w3Y2k2yk10.k2y2ky2cy4wy3Y2k2yk10.k2y2ky2cyw2ywy3Y2k2yk10.k3yky2c6y3Yk3yk11.k2yky2c6y3Yk2yk12.k2yk9y3Yk2yk13.3k9y3Y3k17.k8y2Yk20.k8y2Yk21.3k4y3k24.k4yk26.k4yk23.12k19.k12mk18.k3M6y3Mk18.k3M6y3Mk18.k12Mk19.12k',
    'party-5':
      'together 78.4k27.k4yk25.ky2c3yk24.ky2c3yk3.2l19.k6yk3.2l13.2q4.k6yk18.2q5.2k2y3k25.kv2k2Vk25.k4vVk21.a2.k5v2Vk.w21.k4vyVYk22.k2v3y4Yk4.2o15.k5y4Yk4.2o9.2a4.k5y4Yk15.2a3.k7y4Yk19.k7y2Y2Vk19.k6y2v2VRk4.q13.k4y3v2r4Rk.2q14.k2y2v5r4Rk12.y3.k2v8rV4Rk12.2y.k11r4Rk15.k11r2R2Vk14.k11rv5Vk13.k8r4v5Vk14.17k',
    friend:
      'together 111.3k3.3k22.k3qk.k3qk20.k5qk5qk18.k2q2w9qk17.k2qw9qQk17.k12qQk17.k12qQk18.k10qQk13.3k3.3k7qQk13.k3rk.k3rk5qQk13.k5rk5rk3qQk13.k2r2w9rkqQk14.kr2w9rRkQk15.krw10rR2k16.k11r2Rk17.k11r2Rk18.k9r2Rk20.k7r2Rk22.k5r2Rk24.k3r2Rk26.kr2Rk28.kRk30.k',
    stage:
      'together 110.4k26.2k4W2k17.y5.kWw6Wk15.3y3.kW3wHWH3Wk15.y4.k8W2hk3.y16.kWHWHWHWH2hk2.3y15.k8W2hk3.y16.k2WHWHWH3hk20.k2Wh2W5hk20.2kW7h2k19.k2y2k4h2k2Yk18.k4y4k4Yk18.k8y4Yk19.12k22.k4h3Hk17.c5.k4h2Hk17.3c4.k4h2Hk5.c12.c5.k4h2Hk4.3c17.k4h2Hk5.c18.k4h2Hk25.k3h2Hk25.k3hHk26.k3hHk26.k3hHk27.4k',
    photo:
      'together 120.w29.w.w.w28.3w17.10k7w14.k7h3Hk.3w16.k7h3Hkw.w.w10.19kw2k9.k22hk8.k8h6k8hk8.k2H2r3Hk6WkH3yH2jk8.k6Hk2W2bB2hWk3yH2jk8.k5Hk2W2w3bB2hk3H2jk8.k5HkWb2w2kb2Bhk3H2jk8.k4Hk2W2b4k2B2hk2H2jk8.k4HkWh2b4k2B2hk2H2jk8.k4HkWhBb4k2B2hk2H2jk8.k5Hkh2Bb2k3Bhk3H2jk8.k5HkWh6B2hk3H2jk8.k6Hk3h2B3hk4H2jk8.k7jk6hk7jk8.k8j6k8jk8.k22jk9.22k',
    hidden:
      'together 142.4k26.2k4n2k23.k2nl5nk20.2k10n2k16.2k3nl4nl3n2Nk2q12.k14n2Nqy2q10.k15n2N4q10.k4nl9nl3N2qk9.k3nl15n3Nk8.k4n14kn3Nk8.k4n2k4w2k4w2kn3Nk9.k3n2k2w4k2w4kn2Nk9.k4n2k2w4k2w4k3Nk9.k3nl2k2w4k2w4k4Nk7.k2nl2n14k4Nk7.k17n7Nk6.k17n7Nk6.kN4nM11n7Nk7.k9NM5NM6Nk8.k7NM5NM8Nk9.k20Nk11.k17N2k13.17k',
    goals:
      'together 172.8k22.2k2w5kw2k19.k5w3k4wk17.k6w2h6wk15.k7w2h7wk13.k8w2h8wk12.k8w2h8wk11.k8w4k5w2Wwk10.2k6w7k4wW2k10.2k2h2w10k2w2h2k10.3kw3h8k3hw3k10.2k5w8k4wW2k10.2k5w8k3w2W2k10.k6w8k3w3Wk10.k6wh6kh2w4Wk11.k4wh8whw3Wk12.k4wh8wh4Wk13.k2wh8w2Wh2Wk15.4kW4w3W4k17.4k6W4k19.3kw5W3k22.8k',
    bowled:
      'together 115.4k23.y3.k3wWk22.y3.k3wWk16.y6.y.k4w2Wk16.y5.y.k4w2Wk17.y6.k4w2Wk18.y6.k4rk26.k3wWk12.2y12.k5rk13.2y.5k3.k4w2Wk14.2k4bB2k.k4w3Wk12.k7b2Bk5w3Wk11.kb3ab2k2b2Bk4w4Wk10.kb3ab2kb2kBk4w4Wk9.k9b2k2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k10b3Bk2w5Wk9.kB9b3Bk2w4Wk11.kB7b3Bk3w4Wk11.k3B3b5Bk3w4Wk12.k9Bk4w4Wk13.2k5B2k.8k16.5k',
    won: 'together 103.2k29.k2yk3.4k8.2k10.k4y4k3w2k3.3k2wk10.k2y5k4w4k5wk10.8k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk3w5k4w5k11.kWh4k4.2k3w3k13.kWhk9.3k16.kWhk28.kWhk28.kWhk28.kWhk28.kWhk28.kWhk28.kWhk29.2k',
    saves:
      'together 140.3k.3k24.kc2okc2ok23.kc2okc2o4k17.4kc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok.k13.kc2okc2okc2ok3O2ko2k11.kc2ok3ok3ok3O2k3ok10.k3o9c3Ok4ok10.k3o9c3Ok4ok10.k3o2c5o2c3O4ok11.k3o2c5o2c3O4ok11.k3o9c3O4ok11.k3o9c3O3ok12.k12o3O2ok13.k12o3Ook15.14kok16.k9b4Bk17.k13wk17.k9b4Bk17.k9b4Bk18.13k',
    band: 'together 102.k18.k11.kck16.kck9.k3ck14.k3ck9.kctmk12.kmtck11.2ktmk10.kmt2k14.ktmk8.kmtk17.ktm8kmtk18.3k8W3k16.2k14W2k13.k3W12w3Wk11.k2W16w2Wk10.k2W16w2Wk10.k3W14w3Wk10.kr4W10w4WRk10.kryr14WRyRk10.k2ry3r3Wy4Wr2Ry2Rk10.k2ry5ryry4r2Ry2Rk10.k3ry4ry2ry3rRy3Rk10.ky2ry3ry4ry2rRy2Ryk10.kry2ryry5ry2ry2RyRk10.k2ryryry6ryryRy2Rk11.k2ryry8ryRy2Rk13.2kr3y6r3yR2k16.3kr6yr3k21.8k',
    tower:
      'together 47.k2n3k25.kW5nk24.kW4nk25.kW2n2k24.3kW4k23.k3yk2y2Yk22.k6y2Yk22.k2yk2yk2Yk22.k2yk2yk2Yk22.k6y2Yk21.2k6y2Y2k19.k2r8k2Rk18.k9r3Rk18.k3rk3rkr3Rk18.k3rk3rkr3Rk18.k9r3Rk18.k9r3Rk17.2k9r3R2k15.k2b12k2Bk14.k12b4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k7b2k3b4Bk14.k12b4Bk14.k12b4Bk15.16k',
    heroes:
      'together 47.k30.kyk28.k3yk26.k5yk17.c8.k3yk23.2k2.kykyk4.k4.c11.2k2v2k.k.k3.2kV2k12.2k2vu3v2k3.2kv2u2V2k9.k2v2uv2u3v3kv2u3v3Vk7.kv2u5v2u3v2u5v4Vk6.k10v3u7v4Vk6.k5v4w6v4wv4Vk6.k4v6w5v5w4Vk7.k3v6w5v5w3Vk8.k4v4w6v4w4Vk8.k14v8Vk8.k11vk10Vk9.k8v4k8Vk11.2k5vk2.krk5V3k13.2k2vk3.k2r2kV2kR2rk14.2k4.k4rk4Rrk20.k5r4R2rk8.c11.k4r5Rrk20.k5r5Rk12.c7.k5r2k3Rrk19.k3r2k2.2k2Rk19.kr2k6.2k21.k',
    story:
      'together 198.4k12.4k11.k4w4k4.4k4wk9.2k8wk2.k8w2k7.kBk9w2kwW7wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3Wwy5wkBk6.kBk4w3h2wh3Wwy5wkBk6.kBk9wh2W5y3wkBk6.kBk2w2h5wh3W3y4wkBk6.kBk4w3h2wh3Wywy4wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3W7wkBk6.kBk4w3h2wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.k2B4k5wh3W3w4k2Bk6.k6B4kwh2W4k6Bk6.k10B4k10Bk7.11k2B11k19.kBk30.k',
    campfire:
      'together 79.k30.krk29.krk28.k3rk3.o19.o3.k3rk26.k5rk25.k2ro2rk5.o19.k2r2o2r2k18.o4.kr3o4rk20.2k2r4o4rk18.krk2r4o4rk18.k4r2oy2o4rk16.k4r2o2y3o3rk16.k4r2o3y3o2rk15.k4r2o4y3o3rk14.k4r2o5y2o3rk15.k2r2o6y2o2rk15.2k3ro2y2c2y2o2r2k13.k2mk2ro2y2c2y2ork2mk11.k2M2k3ro5yo2r2k2Mk11.2k2Mk2r5o3rk2M2k12.k.16k.k11.ktk4m8M4mktk9.k3t4M8k4M3tk8.k3t4k8.4k3tk9.3k16.3k',
  },
  cobble: {
    movies:
      'cobble 119.3k25.4k2w2k20.4k4w4k16.4k3w2k3w5k11.5k3w5k2w6k8.8k3w4k3w6k7.k3w4k3w5k2w6k8.k2w5k3w4k2w4k12.kwy3k3w7k16.k3y2k2w4k20.k3y19k9.2kyk16j4k8.k19j4k8.k19j4k8.k3j9h2j5y4k8.k14j5y4k8.k14j5y4k8.k3j6h5j5y4k8.k19j4k8.k19j4k8.24k8.24k8.24k9.22k',
    'lava-10':
      'cobble 109.k30.krk29.k2rk25.y.kry2rk2.o23.kry2rk2.o22.kr3y2rk24.kr3y2rk21.15k16.k15yk15.k15y4k12.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3z2k2hk11.k3o2Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Z3o3Z4z2k2hk11.k2h9Z4z2k2hk11.k2h9Z4zk3hk11.k2h9Z4zk3hk11.k2h9Z4z4k12.k2h9Z4zk15.k2h9Z4zk16.15k',
    'marsh-5':
      'cobble 113.k9.k19.2kwk7.kmk17.k3wWk4.2kmkMk14.2k4w2Wk2.k2mkMk14.k7wWk.kmk2Mk14.k8w2WkmkM2k16.k3t4w3WkMk18.k4t4wWtWk20.k4t3w3tk21.ktMtw6tk20.k5tM3tk20.3k2tM4tk20.k2m2k5tk20.kmkM2k3t2k19.2km3kr2kt2k19.k2m2k4r3krk17.3k2Mk4rk3rk16.2kr3k3ro5rk17.k3rk3r2o5rk16.k6r3o5rk15.k7r6o2rk15.k3r10ork17.k2r3o3y3o2rk18.k2ro5y2ork20.kr2o3y2ork22.9k',
    'pebble-5':
      'cobble 117.5w30.2w29.2w29.2w29.5w55.3w30.w30.3w55.7k22.3k5W2h3k17.2k11W2h2k14.k2W5w7W3hk12.k3W5w8W3hk11.k6W8h2W3hk10.kh3W17hk9.k2hWhk3hk3hk3hk4hk9.k5h3k5h3k5hk10.k16hq2hk11.k2hq6hk8hHk12.k2H13h2Hk14.2k2H9h2H2k17.3k7H3k22.7k',
    'cairn-3':
      'cobble 111.2k28.2k2W2k25.k6Wk24.k4w2Wk24.k6Wk24.k6hk24.2k4Wkh2k21.k2W4kW3hk20.kh5W4hk20.k10hk20.k10Hk19.4k6h2k18.2k4h6kZ2k2n14.kZ9h4Znln14.k3Z5h5ZN2n15.k13ZNZk16.2k11z2k18.4k5Z5k16.2k4W5k5h2k13.k13W5hk11.k3h9W8hk10.k20hk11.k18Hk13.3k12h3k17.12k',
    thrown:
      'cobble 90.3k23.6k3rk19.3k5r2o2rk11.u6.k6r4ork8.w9.k4r4oyo2rk17.k3r4o2y2o2rk15.2k3r3o4yo3rk14.k4r3o4y2o2rk14.k4r2o5y2o3rk13.k3r2o6y3o3rk12.7k6y2o3rk12.k5W2hk4y3o3rk11.k4Wo3Whk2y3o3rk11.k2Ww2Wo3W2hk3o4rk10.k2W3w2Wo3W2hko4rk11.k7Wyo2W2hk4rk11.kho5W3h2o3hk2rk12.khW2o2W5ho3hk2rk12.kh3Wy6ho3hkrk13.kh3Wo6ho3h2k15.kh2Wo9h2k6.w9.k2h2W2o7hk18.k5ho5hk20.k9hk6.u15.k7hk24.7k',
  },
  rollo: {
    hats: 'rollo 101.22k9.k9ak2yk9qk8.k9ak2yk9qk8.k9bk2yk9Qk9.22k16.2kyk2Hky2k21.kr3y2k3yrk19.kqr8yrbk17.krqr8yr2bk15.krq2r8yr3bk14.krq2r8yr3bk13.krq3r8yr4bk12.k5r8yr4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk11.2k4r10y4b2k9.k22bk8.k22Bk8.k22Bk9.22k',
    hat: 'rollo 84.k21.3k5.2kwk19.k3wk3.k3wk19.k3wk3.kwqwk3.y15.kw2qk3.k2qwk2.3y12.y.kw2qwk.kw2qwk3.y15.kw2qwk.kw2qwk15.y3.kw2qwk.kw2q2wk17.k2w3qk.k3q2wk17.k2w3qk.k3q2wk17.k2w3qwkw3q2wk14.22k9.k3H16k3Hk8.k3H16k3Hk9.3k2H11j6k12.k2H11j4k14.k13r3Rk14.k13r3Rk14.k13r3Rk14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k15.16k',
    'coffee-10':
      'rollo 107.w5.w25.w5.w24.w5.w26.w5.w25.w5.w25.w5.w24.w5.w53.16k15.kw14MWk14.kw14MW5k10.k12w4Wk4wk9.k12w4Wk4wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4Wk4wk9.k12w4Wk4wk9.k12w4W5k10.k12w4Wk14.k12w4Wk15.16k',
    'fish-1':
      'rollo 68.k30.kWk29.kWk29.kWk29.kWk29.kWk10.3k16.kWk7.3k3bk15.kWk6.k6bk15.kWk7.k6bk6.k7.kWk5.4k5bk5.kBk6.kWk3.2k6bB2b2k3.k2Bk6.kWk2.kb7aBa3bk.k3Bk6.kWk.k2b7aBa4bk4Bk6.kWk.kb3w4a2bB5b4Bk6.kW2k2b2kw6bB5b4Bk6.kW2k2b2kw6bB5b4Bk7.kWkbk9bB5b4Bk7.kW2kWk8aB5b4Bk8.k2W2k7aB4abk4Bk9.3k8aB4a2k4Bk12.k7aB3ak2.k3Bk13.k9ak4.k2Bk14.9k6.kBk30.k',
    'fish-huff-5':
      'rollo 110.a30.a6.2r.2r19.a8.3r21.a6.2r.2r21.a89.2k17.k11.k2w3k.2k10.kwk9.k6wk2wk.2k5.k2wk8.k7wk2w2k2w3k.k3wk8.4k4wk2w2k2wk2w2k3wk7.kw3k4wk2w2k2wk2wk4wk6.k2w3k19wk6.k9w15Wk6.k9wk2W2k2Wk2Wk4Wk7.k8Wk2W2k2Wk2W2k3Wk8.k7Wk2W2k2W3k2.k2Wk9.k6Wk2Wk.2k5.k2Wk10.k3W2k.2k10.kWk11.3k16.k',
    colours:
      'rollo 204.8k22.2k8t2k18.2k5t2y5t2k15.k6tyw2y5tmk13.k7t4y6tmk12.kt3r4t2y4t3ntk11.ktrw3r8tnw3nmk10.kt5r8t5nmk9.k3t3r10t3n2tmk8.k21tmk8.k21tmk8.k3t2b15t2mk8.kmtbw2b14t2mk9.kt4b7t3k4tmk10.kmt3b2t2v2tk3.k2t2mk11.km4tvw2vtk3.kt2mk12.k2m3t4v2t3kt3mk13.k3mt4v4t4mk15.2k3m2v7m2k18.2k8m2k22.8k',
  },
  bruno: {
    'baths-10':
      'bruno 111.a24.3a3.3a22.aw3a3.a6.w2a14.5a3.3k4.3a15.3a2.2k3w2k2.3a15.3k.k7wk17.2k3wk9wk15.k15w5k11.k20wk9.k11w5a6wk8.k7w13a2wk8.k6w15awk8.2k7w2k3a2k3a3w2k8.kt2k3w2ktm3ktm6kmk8.k3t3k3tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk9.22k',
    'tea-10':
      'bruno 107.w9.w21.w4.w4.w20.w5.w3.w22.w3.w5.w21.w4.w4.w21.w4.w4.w20.w5.w3.w26.w21.22k9.k2w18l2wk8.k2w18l2wk8.k17w5Bk8.k17b5Bk8.k17b5Bk9.k2bwbw2bwbw2bwbwb4Bk10.k3bw4bw4bw2b4Bk11.k15b3Bk12.k15b3Bk13.k14b2Bk15.k13bBk17.2k10b2k19.k10Bk20.k10Bk20.k10Bk21.10k',
    'pups-5':
      'bruno 109.6k24.2k6M2k21.k10Mk18.2k12M2k15.k5M6k5Mk14.k3M2k6.2k3Mk13.kM3k10.3kMk11.kMk2m3k6.3k2MkMk10.kMk2m3t2k2.2k3m2MkMk10.kMk7t2k7mkMk10.kMkt2k2tkt2kmk2m2kmkMk9.kMk2t2k2tktk2mk2m2k2mkMk8.kMk4t2M2tk3m2M4mkMk9.2k8tk9m2k10.22k9.k22ck8.k18c4mk9.k17t4mk9.k2tm3tm3tm3tmt4mk10.k16t4mk10.k4tm3tm3tm3t4mk11.k15t4mk11.k2tm3tm3tm3t4mk12.k14t4mk13.18k',
    'sit-5':
      'bruno 148.4k15.3k4.4k.k4Mk13.k3M4k4m3k3Mk13.k3Mk10mk2Mk13.k2Mk9t3mkMk14.2k11t3mk15.k12t3mMk13.k2m9t5m2Mk12.k16m2Mk11.k3m4k6m4k3Mk10.k3m4k6m4k3Mk10.k17m3Mk10.k7m6M4m3Mk10.k6m8M3m3Mk10.k2m2q2mM2k2M2kM2m2q2Mk10.k6mM2k2M2kM3m3Mk10.k6m8M3m3Mk10.k6m2M4k2M3m3Mk11.k5m8M3m2Mk12.k6m6M4m2Mk13.k15mMk15.2k12m2k18.3k6m3k23.6k',
    thrown:
      'bruno 109.6k24.2k6W2k20.2k10W2k17.kW3k6B3kWk15.kWk3Mk4Bk3MkWk13.k2Wkw2M6k3MkhWk12.k2Wk3Mk4mk3Mk2hk11.k2W2B2k6t2m2k2B2hk10.k2W2Bk8t2mk2B2hk10.k2WBk2m5t5mkB2hk9.k2W2Bkm3k4m3kmk2B2hk8.k2W2Bk12mk2B2hk8.k2W2Bk12mk2B2hk9.k2WBk3m6M3mkB2hk10.k2WBk3mMk2MkM3mkB2hk10.k2W2Bk2m6M2mk2B2hk11.kWh2Bkm6Mmk2B2hk12.k2Wh2Bk6mk2B3hk13.kW2h2B6k2B3hk15.kW3h6B4hk17.14k17.k14Wk16.k3h2rh2yh2n3hk16.k14hk17.14k',
    movies:
      'bruno 79.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k24yk7.k2y2c17yYk9.k2y16k2Yk11.k2yk2a3k2yk2a3k2Yk13.kyk2a3k2yk2a3kYk15.7k2y7k16.7k2y7k16.k12y2Yk15.k14y2Yk14.k6y4k4y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k',
    furs: 'bruno 166.17k14.k14w3Qk12.kh14w3Qhk11.kh14q3Qh3k9.kh14q3Qk3hk8.kh14q3Qh2khk8.kh17Qh2khk9.k17Qk.khk10.k2q2kq7k2q2k2.khk11.2q2.q2.5k2q5khk11.2q2.q.k5h2q6hk11.2q4.kh12k12.2q4.3k28.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk28.3k',
    hats: 'bruno 110.4k27.k4yk25.k6yk23.k8yk22.k8bk20.2k10b2k17.k7y7Yk16.k7y7Yk17.14k21.2k4y2k22.2k3c5y2k19.ky4c5y2Yk18.ky4c5y2Yk17.k3y3c5y3Yk16.k3y2c6y3Yk15.k12r4Rk14.k12r4Rk10.26k5.k2y8c16yk4.k26yk4.k26yk4.k26Yk5.2k22Y2k8.22k',
  },
  gus: {
    'honk-25':
      'gus 92.y30.y45.7k6.4k14.k7wk.4k4ok12.k9wk9ok10.k5wk3wk9oOk10.k4w2k2wk7o3Ok11.k4w2k2wk3o6Ok12.k9wk6O2k13.k9wk2O4k15.k7w2W2k3r6.3y9.k6wWk3o3k17.k5w2Wk6ok16.k5w2Wko2O4ok15.k5w2W2k4O3ok14.k5w2Wk.2k6Ok13.k5w2Wk3.2k3Ok14.k5w2Wk5.3k14.k5r4Rk9.y11.k5r4Rk10.y10.k5r4Rk11.y10.k5w2Wk23.k5w2Wk23.k5w2Wk24.7k',
    'shoes-5':
      'gus 261.8k23.k8wk22.k8wrk21.k5R4rk21.k5R5rk20.k5R4rw2k19.k5R3rw3r2k17.k5R6r2wr3k14.k5R5rw4rwr2k12.k5R8r2wrw2rk11.k5R3r3yrw3r3wr2k9.k4R8y4r5wrk8.k4R9y3r7wk7.k4R10y2r7wk7.k5R11r7wk7.25k6.k24wk6.k24Wk6.k24Wk7.24k',
    'eggs-5':
      'gus 78.k3.k26.kyk.kyk26.kykyk27.2kyk26.2k4y2k23.k8yk21.ky4c5yk19.k2y4c6yk18.k3y2c7yk18.k2ywk4ywk2yk18.k2y2k4y2k2yk18.k2y2k4o2k2yk18.k4yO2oO4yk18.k12yk16.k2.kyk5yk2yk2.k13.kwk2.kwk3ykw2k2.kwk12.kwk.k3wkyk2wWk.k2wk12.k2wk5wk4wWk2Wwk12.k13wq4Wk13.k12w4Wk14.k2w2q7w5Wk14.k10wq5Wk15.k9w5Wk17.k4wqw6Wk19.k6w4Wk21.3k4w3k25.4k',
    'keys-5':
      'gus 78.4k26.2k4y2k23.k8yk21.ky2c7yk16.c3.ky3c6yk3.c15.k4y4k4yk18.k4yk2.k3yYk18.k4yk2.k3yYk18.k4y4k2y2Yk18.k10y2Yk19.k8y2Yk20.k7y3Yk17.c3.k5y3Yk3.c19.2k2yY4yk23.k2yY4yk23.k2yY4k24.k2yY3yk24.k2yY3yk22.10k20.2k10m2k16.2k2m10M2m2k13.k2m14M2mk11.k8Mt11Mk9.k4Mt10Mt6Mk7.k8Mt11Mt3Mk5.k26Mk5.26k',
    thrown:
      'gus 47.k30.krk22.k6.k2rk6.k13.kr2k3.k3rk4.2krk12.k3r2k.kry2rk.2k3rk12.k5rk2r2yr2k5rk13.k2ry4r2ky4ry2rk13.k2r2y3k2w3k3yrk13.2k2ryk8wk2yr2k8.4k4rk10wk4r4k3.k7rkwkwk4wkwkwk7rk3.k3r3yk2wk6wk2wky5rk5.k3ryk2wkwk4wkwkWwk3yrk6.k4rk12w2Wk2y2rk7.k3rk5w4k3w2Wky2rk9.k2rk4wk4ok2w2Wk2rk9.k3rk3wk6ok3Wk3rk7.k3r2yk3wk4Ok3Wk2y2rk7.k2r4yk3w4k3Wk3y3rk5.k8rk2w6Wk2r3y3rk3.k9ry2kw3W2k9rk4.4k5r3y4k2y3r3k4rk7.3kr4y3r3y2rk3.4k10.kr2y5r2y3rk17.kry4rk2ry3rk17.k4r2k.k5rk17.k3rk4.2k2rk18.kr2k7.krk19.k10.k',
    trouble:
      'gus 68.2k29.k2W2k9.3k15.kw3Wk7.k3w3k12.kw3Wk5.2k3w4Wk4.k6.kw4Wk3.k5w5Wk.4k5.kw4Wk2.k6w5W6k5.kw4Wk2.17k6.kw4Wk2.4kw4kw7k6.kw4Wk.5kw4kw6k7.kw4Wk.18k6.kw4Wk.3k10w5k6.kw4W3k2ok9wk.4k5.kw3kWk4ok4w5Wk3.k7.k2mMk5Ok4w4Wk12.k2mMk5Ok4w4Wk12.k2mMk2O3k5w3Wk13.k2mM3k2.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk14.3k5.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k',
    feathers:
      'gus 79.3k28.k2wWk26.k3w2Wk24.k2wh3Wk16.4k4.k2wh4Wk3.4k7.k3yYk2.k3wh4Wk2.k3bBk6.kycy2Y2k4wh5W2k3baBk6.k2ycyY2k4wh5W2k3baBk6.k2ycy2Yk4wh5Wk3ba2Bk6.k3yc2Yk4wh5Wk3ba2Bk6.k3ycyYk4wh5Wk2ba3Bk7.k3ycYk4wh5WkbBa2Bk8.k3ycYk4wh5Wkba3Bk9.k3yck4wh5WkBa2Bk11.k2ycYk3wh4WkBa2Bk12.k3ycYk2wh3WkbBa2Bk13.k2ycYk2wh3WkBa2Bk15.k2ycYkwh2WkbBaBk17.3kY6kB3k19.khk.khHk.khk21.kh2khH2khk22.kh2khH2khk23.khkhHkhk24.khkhHkhk25.k2hHhk27.khHk29.2k',
    hats: 'gus 141.6k22.4k2wk3w4k17.k5wkyk4w2Wk14.2k5wk3yk3w3W2k11.k7w2ky2k3w5Wk10.k6wkykykyk2w5Wk9.k8wk3yk3w6Wk8.k9wkyk4w6Wk8.k10wk5w6Wk8.k16w6Wk8.k16w6Wk9.kw18kWk11.k14w4Wk12.k14w4Wk12.k18Bk12.k18Bk12.k15w4k12.k14ykBbBk13.15kBbBk27.kBkbBk27.kBbBk27.kBbkBk26.kB2kBk27.k2.k',
  },
  moby: {
    'spout-25':
      'moby 105.k6.k23.kak4.kak21.2k2a4k2a2k19.k2ak2a2w2ak2ak18.kak.ka2wak.2kak16.kak3.k2wk3.kak17.k4.k2wk4.k23.k2ak13.k9.a3.ak2ak4.a6.2kbk13.k2ak9.2k3bk13.k2ak8.k5bk12.8k5.k5bk10.2k8b2k2.k6bk8.2kb9a2b3k6bk7.k2b11a9bk7.k23bk7.k3b2k17bk7.k4b2k16bk8.k22bk9.2kb2Wk8W5bkbk10.kW3k12W2b2k12.k16Wk15.2k12W2k18.2k8W2k22.8k',
    'krill-10':
      'moby 110.5k17.2k6.2kQ3qQ2k14.k2rk3.2k2qQ3qQ2q2k13.2krk.k4qQ3qQ4qk13.kr2k5qQ2qQ4qQqk10.4kr2k4qQ2qQ3q2Qqk9.k4r2qk7qQ3q3Qqk9.4k7qk5qQq3Qk12.k4q3k.3kqQ2q3Qk13.3kqk5.k2q5Qk16.k7.k2q4Qk24.kq4Qk25.k5Qk12.22k9.k22wk9.k15w5bk10.k15a5bk10.k15a5bk11.kaB3aB3aB4a4bk12.k3aB3aB3aB2a4bk13.k13a3bk15.k12a2bk17.2k10a2k19.k10bk20.k10bk21.10k',
    'bottles-5':
      'moby 78.5k26.k3m2Mk25.k3m2Mk25.k3m2Mk25.k3m2Mk25.7k18.w6.k5nk17.3w5.k5nk18.w5.k7nk22.2k8nk20.k8n3Nk19.knl6n3Nk19.knl4c3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk19.knl2c2m3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk15.a3.knl3cm3t2Nk3.a10.a.a2.knl4c3t2Nk2.a.a8.a3.a.knl4c3t2Nk.a3.a13.k8n3Nk19.k8n3Nk20.11k',
    'clams-5':
      'moby 88.w20.6k4.3w16.3k2u2v2u3k2.w16.k5u2v5uk17.kv5u2v5uvk15.k2uv4u2v4uv2uk13.k3uv4u2v4uv3uk11.k5uv3u2v3uv5uk10.k5uv3u2v3uv5uk9.kuv4uv3u2v3uv4uvuk8.k2uv4uvu4kuv4uv2uk8.k3uv3uvk4wkv3uv3uk8.ku7k6w7kuk9.k6jk6wk6jk10.k6jk3w3Wk6jk10.kj5Qk2w4Wk5Qjk10.8k2w4W8k9.k8uk2w2Wk2u6vk8.k4uv4u4k3uvV4vk8.k4uv5uv5uvV4vk9.k4uv4uv5uV4vk11.k3uv4uv5uV3vk13.k3uv3uv4uV3vk15.2kuv3uv4uVv2k18.3k2uv3u3k23.6k',
    hats: 'moby 174.4k27.k4yk26.ky2jyk25.ky4jyk24.ky4jyk23.ky6jyk17.3k2.ky5wjyk2.3k11.k3y2ky7wjy2k3yk10.ky2j3yw2kw2kwj3y2jyk9.ky6j3wk3w7jyk8.ky7j5w8jyk8.ky7jwjwjw8jyk8.ky6jw6jw6jyk7.ky5j2w8j2w5jyk6.ky4jw12jw4jyk6.k24jk6.k25jk4.k17y9Yk4.k17y9Yk5.26k',
    bath: 'moby 169.6k25.k6yk23.k5c3yk21.ky5c4yk19.k4ywk5yk19.k4y2k6yk16.4k3y2k6yk15.k4ok10yk9.k5.k4ok9yk8.2kyk5.k3Ok9y3k5.k3yk6.4k12y5k4yk10.k19yk10.k10y2Y8yk9.k9y6Y6yk8.k9y8Y5yk8.k9y8Y5yk8.k10y7Y4yk9.k5y13Y3yk10.k2y16Ykyk11.k16Yk.k13.k14Yk14.3a3k3a3Y3a2k.2a10.2a3.3a3k3a2k.3a',
    thrown:
      'moby 142.u4.2k16.w12.6k2.w23.k5bk25.k5bk15.10k6b2k13.k3baba3bk5bk2yk11.k16bk3yk9.k2b2k13bk3yk8.k3b2k12bk5yk7.k16bk6yk7.3k4bW9bk4yYyk8.kW2k8W3bk5yYyk9.k11Wbk6y2Yk10.k9W2k7y2Yk11.10k7y3Yk11.w6.2k8y2Yk11.3w5k9y3Yk12.w14y3Yk14.k12y3Yk11.w4.k8y5Yk18.k3y8Yk20.2k3y4Y2k23.7k4.u',
    inside:
      'moby 139.4w3k2wk20.wk3wRkRk4wk17.2w2R2wkMk4w2Rw14.4w2RwRkMk2wk3R2w12.5w3RkWMk3wk2R4w9.6w2Rk2WMk3wk2R5w8.k6Rk3WMk3wWk5Rk8.k6Rk3WMk2w3Wk4Rk8.k5Rk4WMkw5Wk3Rk7.k5Rk5WMk6Wk4Rk6.k4Rk6WMk7Wk3Rk6.k5R6kM8k4Rk6.k3R8kM9k3Rk6.k2Rk18tk2Rk6.k3Rk16mk3Rk7.k3Rk15mk2Rk8.k3Rk14Mk3Rk8.k3Rqk12Mkq3Rk9.k2R2q12k2q2Rk11.kRq2w10Q2wqRk12.5w10Q5w13.4w10q4w15.3w10R3w18.w10kw',
    kinds:
      'moby 173.6k24.2k6r2k20.2k10r2k17.k5r4o5rk15.k3r10o3rk13.k3r4o4y4o3rk12.k2r3o8y3o2rk11.k2r3o3y4n3y3o2rk10.k2r2o2y8n2y2o2rk9.k2r2o2y3n4v3n2y2o2rk8.k2rko2y2nkv2k2vkn2y2okrk8.3ka2kn2ka2k.2ka2ky2ka2k8.k2ab2ak2ab2ak2ab2ak2abak7.ka5ba5ba5ba4bak6.k24bk6.k24bk7.k3b2a5b2a4b2a5bk7.k22Bk8.k22Bk8.k7Ba5Ba8Bk9.k20Bk11.2k16B2k14.2k12B2k18.12k',
  },
  brick: {
    'click-25':
      'brick 45.w3.w25.2k.w.w24.2k2ok6.2k18.k4ok3.3k2ok16.k5ok.wk6o2k13.k5ok2.w.k7ok11.k6ok2.w.k8ok9.k2o2t3ok2.w2.k8ok8.k2o2t3ok5.k6oOok8.k2o2t4ok4.k6o2Ok8.k2o2t4ok4.k5o3Ook6.k3o2t4ok3.k6o4Ok6.k3o2t5ok2.k6o4Ok6.k10oM2k6o5Ok7.k10ok7o4Ok8.k17o5Ok9.k15o5Ok10.k14o6Ok11.k12o6Ok13.k10o6Ok15.2k6o6O2k18.2k2o6O2k22.k7Ok23.k7Mk23.k7Ok23.k7Ok23.k7Ok24.7k',
    'lump-5':
      'brick 151.3k28.k3ok27.k3ok16.k9.k5ok9.o2.3ko3k7.k3ok12.k7ok5.tk3ok11.ko4t4ok.2ktk.3k11.ko6t4ok4ok4.o8.k3o4t11ok12.k19ok11.k16o2O2ok10.k4o2k3o2k4o4Ook11.k3o2k3o2k2o7Ok10.k11o2Oo6Ok10.k14o6Ok10.k14o5Ok11.k7o12Ok11.k4o15Ok12.k2o15Ok14.ko14Ok16.ko12Ok18.3k7O3k22.7k',
    'bricks-10':
      'brick 171.3k4.3k21.k3bk2.k2bBk20.k3b4k2bBk20.k9bBk20.12k19.k12yk18.k12yk18.k12Yk17.kq13k17.k13rk17.k13rk17.k13rk17.k13rk17.k13Rk13.5k13R6k7.k5q13k6qk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11Rk12Rk6.k11Rk12Rk7.11k.12k',
    'cactus-5':
      'brick 78.4k27.k4qk26.kqy2qk26.k4qk25.kn4kNk23.k4ncn2Nk2.4k16.knc4n2Nk.k4nk15.k6n2Nk.k2n2Nk9.4k2.k6n2Nk.knc2Nk8.k4nk.k4ncn2N3k2n2Nk8.k4nk.knc4n3N4n2Nk8.knc2nk.k6n3N4n2Nk8.k4n3k6n3N4n2Nk8.k11ncn3N4n2Nk8.k8nc4n2N7k9.k13n2Nk15.k8N5n2Nk16.19k15.k16tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k',
    hats: 'brick 173.6k25.k2c2y2Yk24.k2c2y2Yk23.2k2c2y2Y2k21.k2y2c2y2Y2yk19.k3y2c2y2Y2yYk17.k2c2y2c2y2Y2y2Yk15.ky2c2y2c2y2Y2y3Yk13.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk11.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk9.24k7.ky7c16yk6.k24yk6.k24yk6.k24Yk7.24k',
    thrown:
      'brick 86.k30.kyk28.k2yk28.k2yk27.k4yk25.k5yk2.3k20.k3ywy3k3yk8.14k2w6yk8.k12t2Okw5yk5.4wk12o2Okw5yk9.k12o2Ok5wk10.k3okok2okoko2Ok4wk11.k4ok4ok2o2Ok2w3yk5.5wk3okok2okoko2Ok3w2yk10.k12o2Ok4w2yk9.k5o4k3o2Okwy3w2yk8.k14Okw6yk4.4wk14Ok2y2k4yk7.k14Ok2yk.4k9.14kw2yk25.k5yk26.k3yk28.k2yk28.k2yk29.kyk30.k',
    museum:
      'brick 111.2k28.2k2c2k25.k6ck22.2k7ct2k18.2k5c2r3c2t2k15.k7c2r3c3tck12.2k8c2r4c4t2k9.k22tk7.k24tk7.24k9.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk9.24k7.k24ck6.k24ck6.k24tk6.k24tk7.24k',
    glazes:
      'brick 107.10k21.k10bk21.k6w3Wk21.k5w3Wk23.k4w3Wk23.k3w3Wk23.k5w3Wk21.k7w3Wk20.k7w4Wk18.k9w3Wk17.k10bW3Bk15.k11bW4Bk14.k12w4Wk14.k12w4Wk14.kwb5wb4w4Wk14.kwBb3wbBb3w4Wk14.k2wBbwbBwBbwb4Wk14.k3wBbB3wBb5Wk15.k3wB5wB4Wk16.k10w4Wk17.k8B4Wk19.k7B3Wk20.k6w4Wk21.k5w3Wk23.8k',
  },
  nimbo: {
    'drizzle-25':
      'nimbo 110.5k25.2kw4W2k22.k6w3Wk20.k8w3Wk16.3k9w4Wk14.k4W7w6W2k11.k6W5w9Wk9.kW5w16Wk7.k2W5wW2k4W2k8Wk6.k3W3w2W2k4W2k8Wk6.k11W2k11Wk6.k24Wk7.k22hk9.k20hk11.2k3h10k4hk14.3k10.4k48.a5.a5.a19.a5.a5.a18.a5.a5.a55.b5.b5.b19.b5.b5.b18.b5.b5.b',
    'cookies-10':
      'nimbo 139.5k25.2k5t2k21.2k9t2k18.k13tk16.k2t3c4t2M4tk15.kt5c3t2M4tk14.k3t3c9tmtk13.k4t2M10tmk12.k5t2M10t2mk11.k15t2M2mk11.k10t2M3tM4k11.k10t2M2t2k4n2k9.k13tk8nk9.k3t2M6tk10nk8.k3t2M6tk8nwnk9.k9tk8n2wNnk8.k9tk7n2wn2Nk9.k2t2m3tmk2nw3n2w2n2Nk10.2kt5mk2n2wn2w2n3Nk12.2k4mk3n3w3n3Nk14.6k3nw3n3Nk20.k2n8Nk21.k2n6Nk23.2kn3N2k26.4k',
    'plant-5':
      'nimbo 79.2k29.k2yk27.k4yk24.3k4y3k21.k2yky2myk2yk19.k4y4m4yk18.k4y4m4yk18.k4y4m4yk19.k4y2m4yk20.k10yk20.k10y3k16.4k3y2k3yk3N2k13.k4n3kNn3k4n2Nk11.k5l2nkNn2N4n3Nk10.k2n3l4nNnk8Nk11.k7nkNn2k5N2k13.k5n2kNnk.5k16.16k15.k16tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k',
    'pad-5':
      'nimbo 108.y2.y2.y25.2y.y.2y25.7y86.14k17.k14uk14.2k15uv2k11.k20vk9.k4v3w9v2r3vVk8.k4v3w9v2r3vVk8.k2v2w3W2w4v2b4v2yVk7.k3v2w3W2w4v2b4v2y2Vk6.k5v3w9v2n2v3Vk6.k5v3w9v2nv4Vk6.k20v4Vk6.k18v6Vk6.k16v8Vk5.k8v10k8Vk4.k7vk10.k7Vk4.k7vk10.k7Vk5.k5vk12.k5Vk7.2k2vk14.k2V2k10.2k16.2k',
    hats: 'nimbo 42.12k19.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k12rk18.k12rk18.k12rk15.4k8j8k11.k20jk10.k20jk11.20k15.kb7a4bk15.4k2b5a5b4k11.k20bk9.k22bk8.k6b3w4b3w7bk7.k6bw2k4bw2k7bk7.k6bw2k4bw2k7bk7.k23bk7.k9b4k9bk9.k21Bk10.2k17B2k13.17k',
    thrown:
      'nimbo 45.5k25.2k5W2k22.kW4w4Wk20.k7w4Wk19.k8w3Wk17.2kW8w4W3k13.k4W6w8W2k10.k6W4w11Wk8.k22Wk8.k23Wk6.k24Wk7.k8W6k9Wk7.k7Wk4n2Nk7Wk9.k6hk4n2Nk7hk10.k5hk4n2Nk5h2k12.6k4n2N6k19.k3n3Nk20.5k3n3N5k15.k8n8Nk15.k7n7Nk17.k6n6Nk19.k5n5Nk21.k4n4Nk23.k3n3Nk25.k2n2Nk27.knNk29.kNk30.k',
    retro:
      'nimbo 133.19k12.k2a3b8W3h3bk11.k2a3b6W3j2h4bk10.k2a3b6W3j2h3b2Bk9.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b8W3h3b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10r2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10h2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w7h3w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk9.22k',
    skies:
      'nimbo 42.kyk23.k5.kyk5.k16.kyk3.5k3.kyk16.kyk.k5yk.kyk18.k.k7yk.k20.ky4c4yk20.ky5c5yk18.k2y6c5yk15.3k2y6c5yk14.k2yk2y5c4y5k13.3k4y2c3y2k3w2W2k13.k8yk7w2Wk13.k5y3k7w2Wk14.k2y2k4W5w4W2k13.2k17Wk12.k19Wk11.k20Wk10.k20Wk10.k20Wk10.k20Wk11.k8h5k5hk13.2k5hk5yk2h2k16.5k5y4k21.k5y2k19.a3.k8yk.a16.a2.k8yk2.a15.a4.3k4yk2.a23.k3yk26.k2y2k27.kyk',
  },
  nook: {
    'pies-10':
      'nook 74.w5.w5.w20.w5.w5.w19.w5.w5.w19.w5.w5.w18.w5.w5.w53.8k21.3k5c3t3k17.k6c2R2c3tmk15.k3c2R2c2R2c2Rt2mk13.kt3c2R2c2R2c2Rt3mk11.k4tc2R2c2R2t2Rt4mk9.k6t2R6t2Rt5mk8.k17t5mk8.24k7.k24Wk7.k18W5Hk7.k5hW4hW4hH2h4Hk9.k4hW4hW4hHh5Hk9.k4hW4hW4hHh4Hk11.k4hW3hW3hHh5Hk11.k4hW3hW3hHh4Hk13.k3hW3hW3h6Hk13.k12h4Hk15.16k',
    'rings-25':
      'nook 105.14k17.k14tk16.k2t10m2Mk16.k2t10m2Mk16.k2t2m6c2m2Mk16.k2t2mc4mc2m2Mk16.k2t2m6c2m2Mk16.k2t3m4k3m2Mk16.k2t2mk4yk2m2Mk13.w2.k2tmk6ykm2Mk2.w10.w2.k2tk8yk2Mk2.w8.a.w2.ktk4y2r2yYykMk2.w.a6.a.w2.ktk3yrq2ry2YkMk2.w.a6.a.w2.ktk3y4ry2YkMk2.w.a6.a.w2.ktk3y4r3YkMk2.w.a6.a.w2.ktk4y2ry3YkMk2.w.a8.w2.k2tk2y6Yk2Mk2.w10.w2.k2tmky5Ykm2Mk2.w13.k2t2mk2y2Yk2m2Mk16.k2t3m4k3m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk17.14k',
    'mats-5':
      'nook 136.6k5.6k14.k6ok3.k6ok13.k6ok3.k6ok13.k6ok3.k6ok13.k4r2Rk3.k4r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk10.4k4r2R5k4r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2R2k8.k10wk10w2k9.10kt10k2mk8.k3m3trtrtrtrtrtr3t2mk8.k2m18t3mk6.k3m3tm2tm2tm2tm2tm3t2mk6.k2m20t3mk4.k26Mk5.26k',
    'garden-5':
      'nook 110.4k27.k4yk25.k6yk23.k3y2m3yk18.3k.k3y2m3yk.3k13.k3q2k3y2m3y2k3bk11.k5q2k6y2k5bk9.k3qw3q2k4y2k3bw3bk8.k2q3w2qk.4k.k2b3w2bk8.k3qw3qk.k2Nk.k3bw3bk9.k5qk2.k2Nk2.k5bk11.k3qk3.k2Nk.3k3bk13.3k.k2.k2N2k2n4k14.kN2knk.k2Nk4nkNk14.kNk3n2k2N2k2n2kNk14.kN2knk.k2Nk.2k.kNk11.24k7.k24tk6.k24tk6.k20o4Ok6.k20o4Ok6.k20o4Ok6.k24Ok6.k24Ok7.24k',
    hats: 'nook 43.10k21.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k10rk20.k10rk18.3k7j6k15.k16jk14.k16jk15.16k16.2k8h4H2k15.k10h6Hk12.2k12h6H2k9.k14h8Hk7.k16h8Hk7.24k10.k14w4Wk12.k6w6k2w4Wk12.k6wk2wk4w4Wk12.k6wk2wk4w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk13.18k',
    thrown:
      'nook 145.k30.kRk27.2kr2R2k24.k4r3Rk22.k5r4Rk19.2k6r5R2k16.k9r6Rk14.kr15kRk8.5a.k11w4Wk15.k11w4Wk15.k4w7j4Wk15.k4w7j4Wk8.6w.k4wj2wj2wj4Wk15.k4wjwkjwkj4Wk15.k4wj2wj2wj4Wk15.k4w7j4Wk9.5a.k4w7j4Wk15.k4w7j4Wk15.k3wk7jk3Wk16.3kH7kH3k18.kHk7.kHk19.kHk7.kHk18.kHk9.kHk18.k11.k',
    shell:
      'nook 164.24k7.k24hk6.k2h2rh2yh2n14hk6.k2h2rh2yh2n14hk6.k24hk6.k22j3k6.k22j3k6.k22j3k6.k3j2l17j3k6.k4j2l16j3k6.k5j2l8j2h5j3k6.k6j2l7j2h5j3k6.k5j2l15j3k6.k4j2l10j3w3j3k6.k3j2l4j6lj3w3j3k6.k9j6lj3w3j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k7.24k',
    painted:
      'nook 109.6k25.k6hk7.2k14.kh6khk5.kmMk8.18k2.kmMk7.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k4W2n3Wn8WkmMk10.4k2n3kn9kmMk10.k2wk2nk2wk3w4W2kmMk10.k2wk2nk6w4WkmMk11.k3w2kr3y3b4W4k11.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k12w3Wk3nNk10.k12w4W4k11.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk15.16k',
  },
  unknown: {
    unknown:
      'finds 143.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k9yc14yk7.k2y6c13yYk9.k18y2Yk11.k16y2Yk13.k14y2Yk15.k12y2Yk16.k12y2Yk16.k12y2Yk15.k14y2Yk14.k14y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k',
  },
};
