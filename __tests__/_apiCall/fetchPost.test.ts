import fetchAllPost from '../../src/controllers/postController';
import { sendGetRequest } from '../../src/services/network';

const mockedSendGetRequest = sendGetRequest as jest.MockedFunction<
  typeof sendGetRequest
>;

describe('fetchAllPost API Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch posts successfully', async () => {
    const mockData = [
      {
        userId: 1,
        id: 1,
        title: 'Title',
        body: 'Body',
        link: 'https://url.com',
        comment_count: 8,
      },
    ];

    const mockResponse = {
      isSuccess: true,
      data: mockData,
    };

    mockedSendGetRequest.mockResolvedValue(mockResponse);

    const result = await fetchAllPost();

    expect(result).toEqual(mockResponse);
    expect(mockedSendGetRequest).toHaveBeenCalledTimes(1);
  });

  it('should handle API error', async () => {
    const errorMessage = 'Network Error';
    mockedSendGetRequest.mockRejectedValue(new Error(errorMessage));

    await expect(fetchAllPost()).rejects.toThrow(errorMessage);
    expect(mockedSendGetRequest).toHaveBeenCalledTimes(1);
  });

  it('should return empty array when no posts found', async () => {
    const mockResponse = {
      isSuccess: true,
      data: [],
    };
    mockedSendGetRequest.mockResolvedValue(mockResponse);

    const result = await fetchAllPost();
    expect(result.data).toHaveLength(0);
  });

  it('should call the correct API endpoint', async () => {
    mockedSendGetRequest.mockResolvedValue({ isSuccess: true, data: [] });

    await fetchAllPost();

    expect(mockedSendGetRequest).toHaveBeenCalledWith('/posts');
  });
});
