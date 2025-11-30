import authentication from './authentication';
import newMediaTrigger from './triggers/newMedia';
import updateMediaAction from './creates/updateMedia';

const app = {
  version: '1.0.0',
  platformVersion: '15.0.0',
  authentication,
  beforeRequest: [
    (request: any, z: any, bundle: any) => {
      // Add Bearer token authentication to all requests
      request.headers = request.headers || {};
      request.headers.Authorization = `Bearer ${bundle.authData.apiToken}`;
      return request;
    },
  ],
  afterResponse: [],
  triggers: {
    [newMediaTrigger.key]: newMediaTrigger,
  },
  creates: {
    [updateMediaAction.key]: updateMediaAction,
  },
};

export default app;

