import APIConstants from '../constant';
import { sendGetRequest } from '../services/network';

const fetchAllPost = async () => {
  const res = await sendGetRequest(APIConstants.getAllPosts);
  return res;
};

export default fetchAllPost;
