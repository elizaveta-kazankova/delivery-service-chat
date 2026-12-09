import { SagaStore } from './types';
import createSagaMiddleware from '@redux-saga/core';
import { applyMiddleware, createStore, Store } from 'redux';
import { rootReducer } from './reducer';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunkMiddleware from 'redux-thunk';
import { rootSaga } from './saga';
import { createWrapper } from 'next-redux-wrapper';
import { AppState } from './state';

function makeStore(): SagaStore {
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunkMiddleware, sagaMiddleware)));
  (store as SagaStore).sagaTask = sagaMiddleware.run(rootSaga);

  return store;
}

export const store = makeStore();

export const storeWrapper = createWrapper<Store<AppState>>(() => store, {
  serializeState: (state) => JSON.stringify(state),
  deserializeState: (state) => JSON.parse(state)
});
