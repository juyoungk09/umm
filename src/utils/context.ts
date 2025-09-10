
import { createContextId } from '@builder.io/qwik';


export const AppStateContext = createContextId<User>('auth-state');