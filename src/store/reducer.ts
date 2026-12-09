import { combineReducers } from 'redux';
import { authReducer } from './auth';
import { profileReducer } from './profile';
import { messagesPageReducer } from './pages/messages';

export const rootReducer = combineReducers({
  auth: authReducer,
  profile: profileReducer,
  pages: combineReducers({
    messages: messagesPageReducer
  })
});