const proxy = process.env.CI ? true : process.env.PROXY === 'true';
export const isDev = process.env.NODE_ENV !== 'production';
const axios = {
  proxy,
  debug: isDev,
  credentials: true,
};

export default axios;
