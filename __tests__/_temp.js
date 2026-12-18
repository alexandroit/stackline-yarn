/* @flow */

import fs from 'fs';
import os from 'os';
import path from 'path';

export default function(filename?: string): Promise<string> {
  return fs.promises.mkdtemp(path.join(os.tmpdir(), filename || 'd-'));
}
