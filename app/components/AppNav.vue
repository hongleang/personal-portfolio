<script lang="ts"></script>

<template>
  <header
    class="fixed top-0 left-0 flex lg:hidden items-center justify-between w-full h-16 px-4 border-b bg-white z-10"
  >
    <div>
      <div>
        <NuxtLink to="/" class="flex items-center gap-2 p-3 group">
          <Icon name="heroicons-solid:command-line" size="1.5rem" />
          <span class="group-hover:underline group-hover:underline-offset-1 font-medium text-lg"
            >Hongleang Lim</span
          >
        </NuxtLink>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <button class="block md:hidden">
        <Icon name="fa7-solid:align-justify" />
      </button>
      <nav class="hidden md:flex gap-3">
        <NuxtLink
          to="/blogs"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:file-pen-line" />
          <span>Blog</span>
        </NuxtLink>
        <NuxtLink
          to="/projects"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:github" />
          <span>Projects</span>
        </NuxtLink>

        <NuxtLink
          to="/about-me"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:message-circle-more" />
          <span>About Me</span>
        </NuxtLink>
      </nav>
    </div>
  </header>

  <aside id="sidebar" class="sticky hidden lg:block top-0 h-screen min-w-64 w-64 overflow-y-auto border-e">
    <div class="m-6 pb-5 border-b">
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <Icon name="heroicons-solid:command-line" size="1.5rem" />
          <span class="group-hover:underline group-hover:underline-offset-1 font-medium text-lg"
            >Hongleang Lim</span
          >
        </NuxtLink>
        <button class="p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg">
          <Icon name="lucide:moon" />
        </button>
      </div>
    </div>
    <div class="m-6 pb-5 border-b">
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-xl font-medium">About Me</h3>
        <Icon name="fluent-emoji-flat:rocket" size="1.5rem" />
      </div>

      <p class="text-sm text-gray-500">
        Hey, I'm <span class="font-medium text-black">Hong</span> — a fullstack web developer.
        I work mostly with laravel stack and Vue.js.
      </p>
    </div>

    <div class="m-6 pb-5 border-b">
      <nav class="flex flex-col gap-3">
        <NuxtLink
          to="/blogs"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:file-pen-line" />
          <span>Blog</span>
        </NuxtLink>
        <NuxtLink
          to="/projects"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:github" />
          <span>Projects</span>
        </NuxtLink>

        <NuxtLink
          to="/about-me"
          class="flex items-center gap-2 p-3 hover:bg-gray-200 hover:text-neutral-800 rounded-lg"
        >
          <Icon name="lucide:message-circle-more" />
          <span>About Me</span>
        </NuxtLink>
      </nav>
    </div>
  </aside>
</template>
