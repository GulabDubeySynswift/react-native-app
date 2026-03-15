import Config from 'react-native-config';

type EnvKey =
  | 'API_BASE_URL'
  | 'AI_API_BASE_URL'
  | 'AI_API_KEY'
  | 'WORKSPACE_ID'
  | 'FCM_SERVER_KEY'
  | 'SENTRY_DSN'
  | 'ENV';
  
export const getEnv = (key: EnvKey): string => {
  const value = (Config as Record<string, string | undefined>)[key];
  if (!value) {
    // In dev we log missing envs; in prod you might want to throw or send to monitoring
    // eslint-disable-next-line no-console
    console.warn(`Missing env variable: ${key}`);
    return '';
  }
  return value;
};

export const ENV = {
  API_URL: Config.API_URL,
  API_BASE_URL: getEnv('API_BASE_URL'),
  AI_API_BASE_URL: getEnv('AI_API_BASE_URL'),
  AI_API_KEY: getEnv('AI_API_KEY'),
  WORKSPACE_ID: getEnv('WORKSPACE_ID'),
  FCM_SERVER_KEY: getEnv('FCM_SERVER_KEY'),
  SENTRY_DSN: getEnv('SENTRY_DSN'),
  ENV: getEnv('ENV'),
};
