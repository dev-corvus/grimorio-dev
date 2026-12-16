<p align="center">
  <a href="https://www.figma.com/design/RDQjro76rHCHRuB0rXhTfd/Grim%C3%B3rio-Dev?node-id=0-1&p=f"><img src="https://shields.io/badge/figma-link-purple?logo=figma&logoColor=white" alt="Figma" /></a>
  <a href="https://dev-corvus.github.io/grimorio-dev"><img src="https://img.shields.io/badge/github_pages-deploy-blue?logo=github&logoColor=white" alt="GitHub Pages" /></a>
</p>

<div align="center">  
  <img src="https://shields.io/badge/HTML-%23E34F26.svg?logo=html5&logoColor=fff" alt="HTML" />
  <img src="https://shields.io/badge/CSS-639?logo=css&logoColor=fff" alt="CSS" />
  <img src="https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=fff" />
</div>

<div align="center">
  <br>
  <img src="./assets/images/icons/transforme-se-logo.png" alt="Transforme-se" height="50" valign="middle">
  <br>
  <br>
  <a href="https://proa.org.br"><img src="./assets/images/icons/proa-logo.png" alt="Instituto PROA" height="24" valign="middle" /></a>&nbsp;&nbsp;<a href="https://serasaexperian.com.br"><img src="assets/images/icons/serasa-logo.png" alt="Serasa Experian" height="24" valign="middle" /></a>
</div>


---

<span style="display: flex; align-items: center"><img src="./assets/images/logo-circle-grimorio-dev.svg"> O Grimório Dev... A responsive institutional/creative/professional page/application/service from company/portfolio to showcase a this and that.

---

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/image-icon.png"> Visual Preview

![Final Output Preview](./assets/images/hero-section-recording.gif)

<p align="center">
  <em>Figure 1: Full desktop layout of landing page.</em>
</p>

<p align="center">
   <img src="./assets/images/focus-states-mobile-recording.gif" width="48%" alt="Mobile responsive preview" />
</p>

<p align="center">
  <em>Figure 2: mobile responsive showing focus states.</em>
</p>

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/person-icon.png"> Equipe - Squad 2

| Nome | Papel | Linkedin | GitHub |
| :--- | :---: | :---: | ---: |
| Alex Furukawa | Product Owner/Dev Frontend |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](linkedin.com/in/lexkawa/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/dev-corvus/) |
| Davi Henrique | Dev Frontend |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/davi-henrique-cordeiro-571029408/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/Davihsc18) |
| Isabel dos Santos | UX/UI |  [![LinkedIn](https://custom-icon-badges.demolab.com/badge/%20-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/isabelsantosneves/) | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/IsabelSantosDev) |
| Kauê Batista | Dev Frontend |  - | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/kauebatista72) |
| Leila Cristina | Dev Frontend |  - | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/spheressong-wq) |
| Nicolly Menezes | UX/UI |  - | - |
| Riyan Querino | Scrum Master/Dev Frontend |  - | [![GitHub](https://img.shields.io/badge/%20-%23121011.svg?logo=github&logoColor=white)](https://github.com/phantera-ark)|

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/feature-icon.png"> Features

* **Semantic Web Structure:** Built entirely with native HTML5 semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`), as well as aria-label to ensure accessibility and clear document hierarchy
* **Responsive Layout:** Fluid layouts implemented using CSS Flexbox and media queries to adapt cleanly between mobile devices, tablets, and desktop displays
* **Styling & Visual Identity:** Cohesive color palette and typography centered around personal design choices, utilizing CSS custom properties (variables) for consistent maintenance
* **Extra:** Focus States in orange

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/wrench-icon.png"> 5. Tools & Technologies

| Category | Tools / Frameworks |
| :--- | :--- |
| **Markup & Semantics** | HTML5 (Semantic Elements, ARIA Attributes) |
| **Styling & Layout** | CSS3 (Flexbox, CSS Variables, Media Queries, Focus States) |
| **Design & Assets** | [Figma](https://www.figma.com/design/cKmA01QadQI2HPQhdcaH5H/portifolio23?node-id=0-1&p=f&t=pVNOAur8NRrnLEsz-0), [Google Fonts](https://fonts.google.com/specimen/Courier+Prime) |
| **Version Control & Collaboration** | [Git, GitHub](https://github.com/grimorio-dev)|
| **Code Editor** | Visual Studio Code |
|  **Deployment & Build Tools:** | [GitHub Pages](https://dev-corvus.github.io/portfolio) |


## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/folder-icon.png"> 6. Project Structure

```text
├── assets/
│   ├── images
|   |      └── icons
├── index.html
├── style.css
└── README.md
```

## Supabase login setup

The login form accepts an email or a username. Username resolution runs only in the
`login` Edge Function, using its server-side service-role client; the service-role
key is never included in the frontend.

1. Apply the migration with `supabase db push`. It creates an access-restricted rate-limit
   store and a trigger that writes new signup usernames to `public.profiles` in
   lowercase. It does not change `public.profiles` RLS policies.
2. Deploy the function with `supabase functions deploy login`. The function
   intentionally disables gateway JWT verification so unauthenticated users can
   sign in; it performs its own credential verification and rate limiting.
3. Configure `LOGIN_ALLOWED_ORIGINS` as a comma-separated list of exact origins,
   for example:

   ```sh
   supabase secrets set LOGIN_ALLOWED_ORIGINS="https://grimorio-dev.vercel.app,https://dev-corvus.github.io,http://localhost:5500,http://127.0.0.1:5500"
   ```

   The production origin must match where the site is hosted. Local development
   is limited to the listed localhost origins.
4. Confirm the Supabase project URL and publishable/anon key in
   `backend/supabaseClient.js` belong to the same project as the Edge Function.

The database migration assumes `public.profiles` has `id` and `username` columns
and that `id` references `auth.users.id`. Username login requires profiles to
contain a lowercase username; the migration provisions this for new signups.
Rate limits are 10 attempts per identifier and 50 attempts per client IP in a
15-minute window. Both invalid-credential responses are intentionally identical.

## Quiz hint setup

Apply the `20261203000300_quiz_question_hints.sql` migration with `supabase db push`.
It adds a nullable `hint` column to `public.quiz_questions`. Enter a hint for each
question in Supabase; the quiz loads it when the Deninho hint button is clicked.

## Profile setup

Run `supabase db push` to apply the profile migration. It adds public profile fields,
creates the `profile-avatars` storage bucket, and includes the profile details in the
authenticated ranking response. E-mail addresses and passwords remain managed by
Supabase Auth and are not exposed in the ranking.

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/book-icon.png"> 7. Reflection & Retrospective

This section turns a generic project into a compelling case study.

### What I Learnt
* **Technical / Domain Knowledge:**
  * Did you learn a new library, algorithm, statistical method, or design technique?
  * *nth-child* - 
  * *object-fit: cover* - 
  * *clamp* - 
  * *CSS Animation:* @keyframes & [animate.css](https://animate.style/)
  * *Focus States* - focus-visible, focus-within
  * *Block* - 
  * *Position* - relative, absolute
  * *scroll-behavior: smooth !important* - 
* **Process & Workflow:**
  * improved commits: smaller features, better naming and targeting individual files when commiting

### What I Would Have Done Differently
* **Architecture & Scoping:**
  * responsive design: review clamp and character limit for responsiveness, and use cases
  * groupped classes: instead of groupping them at the end, could've thought about implementing it earlier 
* **Alternative Approaches:**
  * should've added nth-child for even numbers to change the background colour of each section
  * refine figma then start coding 
  * define css variables beforehand 
* **Future Iterations:**
  * model cards for projects descriptions
  * button to toggle english/spanish & german translations
  * hamburger menu for mobile

## <span style="display: flex; gap: 8px;"><img src="./assets/images/icons/bookmark-icon.png"> 9. Agradecimentos
Agradecemos as instituições envolvidas e aos instrutores:
* Mago da Silva, também conhecido como Denis, inspirando na criação do grimório e ao nosso mascote Deninho.
* Grazi Ribeiro, instrutora de projetos com aulas desenvolvidas no formato de sprints.