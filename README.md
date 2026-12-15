# dog.ceo API node worker

**[Buy me a coffee and support the API](https://buymeacoffee.com/elliottlan)**

This depends on cloudflare workers. [The PHP version can be found here](https://github.com/ElliottLandsborough/dog-ceo-api).

[![codecov](https://codecov.io/gh/ElliottLandsborough/dog-ceo-node-worker/graph/badge.svg?token=C5J8DCB12S)](https://codecov.io/gh/ElliottLandsborough/dog-ceo-node-worker)
[![CircleCI](https://dl.circleci.com/status-badge/img/circleci/AE794oGvVf6X3TA8Q3K9s/VnATTx2Uxfk8FnWqqSzCc4/tree/main.svg?style=svg&circle-token=CCIPRJ_U5rg5u1TM6ncCxpPdMDLPU_a9f59c2ec33a92eee4f9187beeb35e7504441fcf)](https://dl.circleci.com/status-badge/redirect/circleci/AE794oGvVf6X3TA8Q3K9s/VnATTx2Uxfk8FnWqqSzCc4/tree/main)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Maintainability](https://qlty.sh/gh/ElliottLandsborough/projects/dog-ceo-node-worker/maintainability.svg)](https://qlty.sh/gh/ElliottLandsborough/projects/dog-ceo-node-worker)
[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=elliottlandsborough_dog-ceo-node-worker&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=elliottlandsborough_dog-ceo-node-worker)

## Info

- To add your own images submit a pull request to https://github.com/jigsawpieces/dog-api-images

## Examples

- Vanilla JS: https://codepen.io/elliottlan/pen/MNEWNx
- Jquery: https://codepen.io/elliottlan/pen/KOXKLG
- Flutter: https://github.com/LIVELUCKY/dogs
- Node.js: https://github.com/mrbrunelli/dog-time-decorator

## Stats

![Screenshot of statistics page](https://github.com/ElliottLandsborough/dog-ceo-api/blob/main/stats.png?raw=true)

## Dependencies

- npm

### Develop

Requires Node.js 22.12 or later. Copy `.dev.vars.example` to `.dev.vars` and fill in the R2 credentials, then:

```bash
npm install
npm run dev          # local, using workerd
npm run dev:remote   # on Cloudflare's network
```

After changing `wrangler.jsonc` (bindings, secrets or `compatibility_date`), or after upgrading Wrangler, run `npm run types` to regenerate `worker-configuration.d.ts` and commit it. CI fails if it is out of date.

### Deploy

```bash
npm run deploy
```

### Test

```bash
npm run test
```

## Endpoints

#### /breeds/list/all

List all breed names including sub breeds.

#### /breeds/list/all/random

Get random breed including any sub breeds.

#### /breeds/list/all/random/10

Get 10 random breeds including any sub breeds.

#### /breeds/list

List all main breed names.

#### /breeds/list/random

Get single random main breed.

#### /breeds/list/random/10

Get 10 random main breeds.

#### /breed/{breed}/list

List sub breeds.

#### /breed/{breed}/list/random

List random sub breed.

#### /breed/{breed}/list/random/10

List 10 random sub breeds.

#### /breed/{breed}

Get main breed info (data is incomplete, see content folder).

#### /breed/{breed}/{breed2}

Get sub breed info (data is incomplete, see content folder).

#### /breeds/image/random

Random image from any breed.

#### /breeds/image/random/3

Get 3 random images from any breed (max. 50)

#### /breed/{breed}/images

Get all breed images.

#### /breed/{breed}/images/random

Get random image from a breed (and all its sub-breeds).

#### /breed/{breed}/images/random/4

Get 4 random images from a breed (and all its sub-breeds).

#### /breed/{breed}/{breed2}/images

Get all images from a sub breed.

#### /breed/{breed}/{breed2}/images/random

Get random image from a sub breed.

#### /breed/{breed}/{breed2}/images/random/5

Get 5 random images from a sub breed.

## Unfinished Endpoints

These endpoints might change in the future...

### Alt tags

```
https://dog.ceo/api/breeds/image/random/alt
https://dog.ceo/api/breeds/image/random/1/alt
https://dog.ceo/api/breeds/image/random/9/alt
```

```
https://dog.ceo/api/breed/hound/images/alt
https://dog.ceo/api/breed/hound/images/random/1/alt
https://dog.ceo/api/breed/hound/images/random/9/alt
```

```
https://dog.ceo/api/breed/hound/afghan/images/alt
https://dog.ceo/api/breed/hound/afghan/images/random/alt
```

### XML Responses

Add 'Content-Type' request header containing 'application/xml' to any endpoint.
