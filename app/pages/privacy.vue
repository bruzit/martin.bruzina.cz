<script setup lang="ts">
import cardData from "~~/content/card.yaml";
import data from "~~/content/privacy.yaml";
import type { Card } from "~~/schemas/card";
import type { Privacy } from "~~/schemas/privacy";

const card = cardData as Card;
const privacy = data as Privacy;
useHead({ title: `${privacy.title} · ${card.name}`, meta: [{ name: "robots", content: "noindex" }] });
</script>

<template>
  <CardFrame>
    <div class="grid gap-4 p-7">
      <h1 class="text-[2rem] leading-tight font-extrabold text-heading">{{ privacy.title }}</h1>
      <dl class="grid max-w-[70ch] gap-3">
        <div v-for="item in privacy.items" :key="item.term">
          <dt class="font-semibold">{{ item.term }}</dt>
          <dd>{{ item.text }}</dd>
        </div>
      </dl>
    </div>
  </CardFrame>
</template>
