<script lang="ts"></script>

<template>
  <main>
    <section id="hero" class="mt-8 mb-16">
      <div class="flex">
        <div class="">
          <h2 class="text-4xl font-bold mb-5">Projects</h2>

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
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped></style>
