<template>
  <details class="about">
    <summary class="about__toggle">
      {{ $t("about_title") }}
      <v-icon
        class="about__icon"
        size="small"
      >
        $expand
      </v-icon>
    </summary>

    <div class="about__body">
      <p>{{ $t("about_lead") }}</p>

      <h2>{{ $t("about_features_title") }}</h2>
      <template
        v-for="n in 3"
        :key="n"
      >
        <h3>{{ $t(`about_feature_${n}_title`) }}</h3>
        <p>{{ $t(`about_feature_${n}_text`) }}</p>
      </template>

      <h2>{{ $t("about_faq_title") }}</h2>
      <template
        v-for="n in 3"
        :key="n"
      >
        <h3>{{ $t(`about_faq_q${n}`) }}</h3>
        <p>{{ $t(`about_faq_a${n}`) }}</p>
      </template>
    </div>
  </details>
</template>

<style lang="scss" scoped>
.about {
  max-width: 720px;
  margin: 32px auto 0;
  padding-bottom: 32px;
  color: rgba(var(--v-theme-on-background), var(--v-medium-emphasis-opacity));
  line-height: 1.8;
}

.about__toggle {
  display: block;
  width: fit-content;
  margin: 0 auto;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &:focus-visible {
    outline: 2px solid rgb(var(--v-theme-primary));
  }
}

.about__icon {
  vertical-align: middle;
}

.about[open] .about__icon {
  transform: rotate(180deg);
}

.about__body {
  margin-top: 16px;
}

h2 {
  margin-top: 32px;
  margin-bottom: 8px;
  color: rgb(var(--v-theme-on-background));
  font-size: 1.25rem;
  font-weight: 700;
}

h3 {
  margin-top: 16px;
  color: rgb(var(--v-theme-on-background));
  font-size: 1rem;
  font-weight: 700;
}
</style>
