import { jest } from '@jest/globals';

export const mockAxios = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
  patch: jest.fn(),
  create: jest.fn(() => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    patch: jest.fn(),
    defaults: {
      headers: {
        common: {
          Authorization: ''
        }
      }
    },
    interceptors: {
      request: { use: jest.fn(), eject: jest.fn() },
      response: { use: jest.fn(), eject: jest.fn() }
    }
  })),
  defaults: {
    headers: {
      common: {
        Authorization: ''
      }
    }
  },
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() }
  }
};

jest.mock('axios', () => mockAxios);

jest.mock('../../src/services/network', () => ({
  sendGetRequest: jest.fn(),
  sendPostRequest: jest.fn(),
  sendPutRequest: jest.fn(),
  sendPatchRequest: jest.fn(),
  deleteRequest: jest.fn(),
}));


