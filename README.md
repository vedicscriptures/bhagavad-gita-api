<div align="center"><h1>Bhagavad Gita API</h1></div>
<p align="center"><img alt="Bhagavad Gita API" src="https://repository-images.githubusercontent.com/314205765/0bb18d80-2b22-11eb-8f6f-ccf20c0c2679" width="400vw"/></p>
<p align="center">
	<a href="https://github.com/PtPrashantTripathi"><img alt="Devloper" src="https://img.shields.io/badge/Devloper-Pt.%20Prashant%20Tripathi-Success.svg?style=flat-square"/></a>
  <a href="https://github.com/vedicscriptures/bhagavad-gita-api/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/github/license/vedicscriptures/bhagavad-gita-api.svg?style=flat-square"/></a>
	<a href="https://vedicscriptures.github.io"><img alt="Website Status" src="https://img.shields.io/website/http/ptprashanttripathi.github.io.svg?down_message=Down&up_message=Online&style=flat-square"/></a>
	<a href="https://github.com/vedicscriptures/bhagavad-gita-api/stargazers"><img alt="stars-shield" src="https://img.shields.io/github/stars/vedicscriptures/bhagavad-gita-api.svg?style=flat-square"/></a>
	<a href="https://github.com/vedicscriptures/bhagavad-gita-api/network/members"><img alt="forks-shield" src="https://img.shields.io/github/forks/vedicscriptures/bhagavad-gita-api.svg?style=flat-square"/></a>
	<a href="https://github.com/vedicscriptures/bhagavad-gita-api/graphs/traffic"><img alt="Total-Downlode" src="https://img.shields.io/github/downloads/vedicscriptures/bhagavad-gita-api/total.svg?style=flat-square"/></a>
</p>
<p align="center">
<a href="https://vedicscriptures.github.io/?resource=bhagavad-gita/1/1#playground">Try the playground</a> · <a href="https://github.com/vedicscriptures/bhagavad-gita-api/issues/new/choose">Report Bug</a> · <a href="https://github.com/vedicscriptures/bhagavad-gita-api/issues/new/choose">Request Feature</a>
</p>
<p align="center">
	<i>Loved the tool? Please consider <a href="https://paypal.me/ptprashanttripathi/100">donating</a> 💸 to help it improve!</i><br/><br/>
	<a href="https://paypal.me/PtPrashantTripathi"><img height='23' src="https://img.shields.io/badge/support-PayPal-blue?logo=PayPal&style=flat-square&label=Donate" alt="Donate"/></a>
	<a href='https://ko-fi.com/ptprashanttripathi' target='_blank'><img height='23' width="100" src='https://cdn.ko-fi.com/cdn/kofi3.png?v=2' alt='Buy Coffee for ptprashanttripathi' /></a>
	<a href="https://www.buymeacoffee.com/ptprashanttripathi" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/default-orange.png" alt="Buy Me A Coffee" height="23" width="100" style="border-radius:1px" /></a>
	<a href="https://ptprashanttripathi.github.io/linkpe?pa=pt1998@ybl&pn=Pt.+Prashant+Tripathi" target="_blank"><img src="https://raw.githubusercontent.com/PtPrashantTripathi/linkpe/main/img/linkpebadge.svg" alt="Support Via UPI" height="23" style="border-radius:1px" /></a>
</p>

## Bhagavad Gita JSON API

Read all 18 chapters online or retrieve a single verse as JSON. Each verse includes Sanskrit, IAST and the available translations and commentaries credited to their authors. [Reader and API reference](https://vedicscriptures.github.io/docs/bhagavad-gita/) · [Dataset on GitHub](https://github.com/vedicscriptures/bhagavad-gita) · [Kaggle download](https://www.kaggle.com/datasets/ptprashanttripathi/bhagavad-gita-api-database)

| Public endpoint | Example |
| --- | --- |
| All chapters | [`/bhagavad-gita/`](https://vedicscriptures.github.io/bhagavad-gita/) |
| One chapter | [`/bhagavad-gita/1/`](https://vedicscriptures.github.io/bhagavad-gita/1/) |
| One verse | [`/bhagavad-gita/1/1/`](https://vedicscriptures.github.io/bhagavad-gita/1/1/) |

```sh
curl -fsSL https://vedicscriptures.github.io/bhagavad-gita/1/1/
```

The public GitHub Pages endpoints accept requests without an API key. This repository also contains the self-hosted Node.js and MongoDB server. Its [route definitions](src/routes/index.js) include `/chapters`, `/chapter/:ch` and `/slok/:ch/:sl`.

For self-hosting, use Node.js 26 LTS and npm 11. Set `MONGODBURI` to a MongoDB database containing the Gita and API key collections, then run `npm install` and `npm start`.

[![https://youtu.be/1OVXdkFoKIg](https://i.imgur.com/aAY2ZNO.png)](https://youtu.be/1OVXdkFoKIg)

## Books and commentary authors

- Swami Tejomayananda
- Swami Sivananda — *The Bhagavad Gita*
- Shri Purohit Swami
- Swami Chinmayananda
- Dr. S. Sankaranarayan
- Swami Adidevananda — *Śrī Rāmānuja Gītā Bhāṣya*, English translation of Rāmānuja’s commentary
- Swami Gambirananda — *Bhagavad Gita with the Commentary of Sankaracarya*, English translation
- Shri Madhavacharya — *Gītā Tātparya Nirṇaya*
- Shri Anandgiri
- Swami Ramsukhdas — *Śrīmad Bhagavadgītā — Sādhaka Sañjīvanī*
- Shri Ramanuja — *Gītābhāṣya*
- Shri Abhinav Gupta — *Gītārthasaṅgraha*
- Shri Shankaracharya — *Bhagavadgītābhāṣya*
- Shri Jayatritha
- Shri Vallabhacharya
- Shri M. Saraswati — *Gūḍhārthadīpikā*
- Shri Shridhara Swami
- Shri Dhanpati
- Vedantadeshika
- Shri Purushottamji
- Shri Neelkanth
- A.C. Bhaktivedanta Swami Prabhupada — *Bhagavad-gītā As It Is*

## 💻 Built with

![Node.js](https://img.shields.io/badge/node.js%20-%2343853D.svg?&style=for-the-badge&logo=node.js&logoColor=white)
![express](https://img.shields.io/badge/express.js%20-%23404d59.svg?&style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?&style=for-the-badge&logo=mongodb&logoColor=white)
![Heroko](https://img.shields.io/badge/heroku%20-%23430098.svg?&style=for-the-badge&logo=heroku&logoColor=white)

## 👨‍💻 Developer

<table>
    <tbody>
	<tr>
        <th align="center">
            <a href="https://github.com/ptprashanttripathi">
                <sub><b>Pt. Prashant Tripathi</b></sub>
            </a>
        </th>
      </tr>
     <tr>
        <td align="center">
            <a href="https://github.com/ptprashanttripathi">
                <img src="https://avatars2.githubusercontent.com/u/26687933?s=200&amp;v=4" width="100px;" alt="">
            </a>
        </td>
    </tr>
	</tbody>
</table>

## Questions and Feedback

**Please contact me using one of the following:**

[![](https://img.shields.io/badge/twitter-%231DA1F2.svg?&style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/ptprashant09)
[![](https://img.shields.io/badge/linkedin-%230077B5.svg?&style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ptprashanttripathi/)
[![](https://img.shields.io/badge/instagram-%23E4405F.svg?&style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/ptprashanttripathi/)
[![](https://img.shields.io/badge/telegram-%233498DB.svg?&style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/ptprashanttripathi/)
[![](https://img.shields.io/badge/facebook-%231877F2.svg?&style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/ptprashanttripathi)
[![](https://img.shields.io/badge/DEV.TO-%230A0A0A.svg?&style=for-the-badge&logo=dev-dot-to&logoColor=white)](https://dev.to/ptprashanttripathi)

<hr>
<p align="center">Developed with ❤️ in India 🇮🇳</p>

## License

[GPL-3.0](LICENSE)
