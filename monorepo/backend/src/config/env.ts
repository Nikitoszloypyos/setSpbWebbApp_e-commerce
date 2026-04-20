import path from 'node:path';

export interface BackendEnv {
  mode: 'inspect' | 'build';
  xmlFeedPath: string | null;
  ymlFeedPath: string | null;
  snapshotOutPath: string;
  frontendSnapshotOutPath: string | null;
  debugDirPath: string;
}

const resolveOptionalPath = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  if (!trimmed) {
    return null;
  }

  return path.resolve(process.cwd(), trimmed);
};

export const getEnv = (): BackendEnv => {
  const mode = process.env.BACKEND_MODE === 'build' ? 'build' : 'inspect';

  return {
    mode,
    xmlFeedPath: resolveOptionalPath(process.env.XML_FEED_PATH),
    ymlFeedPath: resolveOptionalPath(process.env.YML_FEED_PATH),
    snapshotOutPath: path.resolve(
      process.cwd(),
      process.env.SNAPSHOT_OUT_PATH?.trim() || 'data/snapshots/catalog-snapshot.json'
    ),
    frontendSnapshotOutPath: resolveOptionalPath(process.env.FRONTEND_SNAPSHOT_OUT_PATH),
    debugDirPath: path.resolve(process.cwd(), process.env.DEBUG_DIR_PATH?.trim() || 'data/debug'),
  };
};
