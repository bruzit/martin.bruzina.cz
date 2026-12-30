export const tier = process.env.TIER ?? "prod";
export const titled = (title: string) => (tier === "prod" ? title : `[${tier}] ${title}`);
