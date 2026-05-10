<script lang="ts"></script>

<template>
  <main>
    <section class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-5">
        <Icon name="heroicons-solid:command-line" size="3rem" />
        <h2 class="text-4xl font-bold">About Me</h2>
      </div>

      <p class="lg:max-w-2xl">
        Hey there! I'm Hongleang — most people call me Hong. I'm a fullstack web developer based in
        Adelaide, Australia, working with
        <span class="font-bold">Laravel, Vue, MySQL, and TypeScript</span>. I've been writing code
        professionally for around three years, and before that I came from a design background —
        which means I think about both how things work and how they look and feel.
        <br />
        <br />
        What pulled me into development was the realisation that code is one of the few tools that
        lets you sit down with a real problem, reason through it, and build something that genuinely
        solves it. That combination of logic, craft, and tangible outcome is what keeps me hooked.

        <br />
        <br />
        Day to day, I enjoy the full range of the stack — debugging gnarly legacy code, designing
        database queries that don't grind production to a halt, building new features, and
        occasionally making the UI feel a little more human. I like work that has real users on the
        other end of it.

        <br />
        <br />
        I'm currently looking for a role where I can grow alongside a team, sharpen my skills across
        the stack, and work on problems that matter to real customers. If that sounds like your
        team, I'd love to hear from you.
      </p>
    </section>

    <section class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-3">
        <h2 class="text-3xl font-bold">Contacts</h2>
      </div>
      <p class="text-gray-600 mb-5">
        Want to say Hi! Send your message through any of the following medium.
      </p>

      <dl class="lg:max-w-2xl text-heading divide-y divide-default">
        <div class="flex flex-col pb-3">
          <dt class="mb-1">Email address</dt>
          <dd class="font-medium underline">lim.hongleang@gmail.com</dd>
        </div>
        <div class="flex flex-col py-3">
          <dt class="mb-1 text-body">Github</dt>
          <a href="https://github.com/hongleang" target="_blank" class="underline text-blue-600"
            >https://github.com/hongleang</a
          >
        </div>
        <div class="flex flex-col pt-3">
          <dt class="mb-1 text-body">Phone number</dt>
          <dd class="font-medium">+61 449886021</dd>
        </div>
      </dl>
    </section>

    <section class="mt-8 mb-16">
      <div class="flex items-center gap-3 mb-3">
        <h2 class="text-3xl font-bold">What am I doing outside work?</h2>
      </div>
      <p class="text-gray-600 mb-5">Know about me as a person outside of work.</p>

      <div class="block p-6 border border-default rounded-xl shadow-xs">
        <h5 class="mb-3 font-semibold tracking-tight text-heading leading-8">Audiobooks:</h5>
        <ul class="space-y-1 text-body list-disc list-inside mb-3">
          <li>Mythos series by Stephen fry</li>
          <li>Genghis Khan and the Making of the Modern World</li>
          <li>Sapiens: A Brief History of Humankind</li>
        </ul>

        <h5 class="mb-3 font-semibold tracking-tight text-heading leading-8">Podcasts:</h5>
        <ul class="space-y-1 text-body list-disc list-inside mb-3">
          <li>The history of Rome (Like most men, I'm always thinking abt Rome)</li>
          <li>Half arsed History</li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style scoped></style>
