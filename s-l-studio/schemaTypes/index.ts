import { componentsUnion } from './components';
import { objectsUnion } from './objects';
import { pagesUnion } from './pages';
import { settingsUnion } from './settings';

export const schemaTypes = [...settingsUnion, ...objectsUnion, ...componentsUnion, ...pagesUnion];
