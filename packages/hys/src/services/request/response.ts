import { AxiosResponse } from 'axios';

const response = (responseData: AxiosResponse<any, any>) => ({
  data: responseData.data,
  message: responseData.data.message,
});
export default response;
