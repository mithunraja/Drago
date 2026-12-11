
import {env} from '../../environment';


export const getAppUrl = () => {
  const {type, appUrls} = env;
  return appUrls[type].apiUrl;
};