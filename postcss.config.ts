interface PostCssConfig {
  plugins: Record<string, Record<string, never>>;
}

const config: PostCssConfig = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
