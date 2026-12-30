import SnowflakeId from 'snowflake-id';

export const generateSnowflakeId = () => {
  const snowflake = new SnowflakeId({
    mid: 42,
    offset: (2026 - 1970) * 31536000 * 1000,
  });
  return snowflake.generate();
};
