<script setup lang="ts">
  const stacks = [
    { name: 'Laravel', highlight: true },
    { name: 'Vue 2/3', highlight: true },
    { name: 'MySQL', highlight: true },
    { name: 'TypeScript', highlight: true },
    { name: 'PHP', highlight: true },
    { name: 'Nuxt 3', highlight: false },
    { name: 'Docker', highlight: false },
    { name: 'Tailwind CSS', highlight: false },
    { name: 'Bootstrap 5', highlight: false },
    { name: 'REST APIs', highlight: false },
    { name: 'Git', highlight: false },
    { name: 'Linux', highlight: false },
    { name: 'Blade', highlight: false },
    { name: 'Pinia', highlight: false },
    { name: 'VueX', highlight: false },
  ]

  const experiences = [
    { id: 1, duration: '2023-Present', position: 'Fullstack Developer', location: 'Codium' },
    { id: 2, duration: '2022-2023', position: 'Frontend Developer', location: 'Intelischool' },
    {
      id: 3,
      duration: '2018-2022',
      position: 'Master of Interaction design & Web development bootcamp',
      location: 'University of Sydney & Le Wagon',
    },
    { id: 4, duration: '2016-2018', position: 'Architect', location: '5 + A Design' },
    { id: 5, duration: '2012-2015', position: 'Bachelor of Architect', location: 'Limkokwing University' },
  ]
</script>

<template>
  <main>
    <section id="hero" class="mt-8 mb-16">
      <div class="flex">
        <div class="">
          <h2 class="text-4xl font-bold mb-5">Greetings!</h2>
          <p>
            My name is <span class="text-violet-600 font-semibold">Hongleang</span> and I'm glad
            you've found your way here. I build and maintain production web apps with
            <span class="font-semibold text-black">Laravel, Vue, Docker, and MySQL</span>. I've
            spent the most of my working time solving complex business solution — fixing real bugs,
            writing complex queries, and shipping features under real constraints.
          </p>

          <br />

          <div>
            <NuxtLink
              class="inline-flex items-center gap-3 rounded-lg border border-primary-500 p-2 text-sm font-medium hover:bg-gray-300"
              to="/contact"
            >
              <span>More about me</span>

              <Icon name="lucide:arrow-right" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-3">
        <Icon name="lucide:github" size="3rem" />
        <h2 class="text-3xl font-bold">Project</h2>
      </div>
      <p class="text-gray-600 mb-5">Most of my recents personal projects and experiments.</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xk: gap-4">
        <div
          v-for="item in 5"
          :key="item"
          class="p-4 border border-t-violet-500 border-t-4 rounded-lg shadow-sm"
        >
          <div class="flex flex-col gap-3">
            <h4 class="text-sm <>font-light</>">Year</h4>
            <NuxtLink
              href="#"
              class="text-lg font-semibold hover:underline hover:decoration-violet-500 hover:decoration-2"
            >
              Project Name
            </NuxtLink>
            <p class="text-sm">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor, error?
            </p>

            <div class="flex items-center gap-2">
              <NuxtLink
                href="#"
                class="flex items-center gap-2 rounded-lg border-2 p-2 py-1 text-sm hover:border-violet-500"
              >
                <Icon name="lucide:file-code-2" />
                <span class="text-gray-">Repository</span>
              </NuxtLink>

              <NuxtLink
                href="#"
                class="flex items-center gap-2 rounded-lg border-2 p-2 py-1 text-sm hover:border-violet-500"
              >
                <Icon name="lucide:monitor-cloud" />
                <span class="text-gray-">Demo</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-3">
        <Icon name="lucide:cloud-lightning" size="3rem" />
        <h2 class="text-3xl font-bold">Stack</h2>
      </div>
      <p class="text-gray-600 mb-5">What I reach for every day.</p>

      <div class="inline-flex flex-wrap items-center gap-2">
        <div
          v-for="stack in stacks"
          :key="stack"
          class="flex items-center gap-2 rounded-lg border p-2 py-1 text-sm"
          :class="[
            stack.highlight
              ? 'border-violet-500 bg-violet-50 text-violet-800'
              : 'border-gray-300 text-gray-600',
          ]"
        >
          <span class="text-gray-">{{ stack.name }}</span>
        </div>
      </div>
    </section>

    <section id="projects" class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-3">
        <Icon name="heroicons-outline:briefcase" size="3rem" />
        <h2 class="text-3xl font-bold">Experiences</h2>
      </div>
      <p class="text-gray-600 mb-5">Where I've worked.</p>

      <ol class="relative border-s border-default mt-5">
        <li v-for="(experience, index) in experiences" :key="experience.id" class="mb-10 ms-6">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-brand-softer rounded-full -start-3 ring-3 ring-gray-100 bg-gray-100"
          >
            <svg
              class="w-3 h-3 text-fg-brand-strong"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
              />
            </svg>
          </span>
          <time
            class="border border-default-medium text-heading text-xs font-medium px-1.5 py-0.5 rounded"
          >
            {{ experience.duration }}
          </time>
          <h3 class="flex items-center mb-1 text-lg font-semibold text-heading my-2">
            {{ experience.position }}
            <span
              v-if="index === 0"
              class="ms-2 bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded"
              >Latest</span
            >
          </h3>
          <p class="mb-4 text-body">{{ experience.location}}</p>
        </li>
      </ol>
    </section>
  </main>
</template>

<style scoped></style>
