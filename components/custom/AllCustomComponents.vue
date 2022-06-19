<template>
  <div>
    <NavHeader />
    <BannerText />
    <Banner1 />
    <Banner2 />
    <FeatureText />
    <Feature1 />
    <Feature2 />
    <Feature3 />
    <PortfolioText />
    <Portfolio />
    <TeamText />
    <Team />
    <ContactText />
    <Contact />
  </div>
</template>

<script>
export default {
  name: 'AllCustomComponents',
  components: {
    BannerText: () => import('@/components/custom/banner/BannerText'),
    FeatureText: () => import('@/components/custom/features/FeatureText'),
    TeamText: () => import('@/components/custom/team/TeamText'),
    ContactText: () => import('@/components/custom/contact/ContactText'),
    PortfolioText: () => import('@/components/custom/portfolio/PortfolioText'),
    NavHeader: () => import('@/components/custom/header/NavHeader'),
    Banner1: () => import('@/components/custom/banner/Banner1'),
    Banner2: () => import('@/components/custom/banner/Banner2'),
    Feature1: () => import('@/components/custom/features/Feature1'),
    Feature2: () => import('@/components/custom/features/Feature2'),
    Feature3: () => import('@/components/custom/features/Feature3'),
    Portfolio: () => import('@/components/custom/portfolio/Portfolio'),
    Team: () => import('@/components/custom/team/Team'),
    Contact: () => import('@/components/custom/contact/Contact'),
  },

  data() {
    return {};
  },
};
</script>
