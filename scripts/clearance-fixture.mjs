import { posix } from 'node:path';

// The checks instrument copies of the production module under output/.
// Resolve the same imports there in both Vite and the Node transit check.
export function relocateClearance(source, directory) {
  return source.replace(/from '(\.\.?\/[^']+)'/g, (_, path) => {
    const file = posix.join('src/scene', path);
    return "from '" + posix.relative(directory, file) + "'";
  });
}
