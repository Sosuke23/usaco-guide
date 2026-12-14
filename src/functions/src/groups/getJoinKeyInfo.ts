import { onCall } from 'firebase-functions/v2/https';
import { getFirestore } from '../firebase';
import getJoinKeyData from './utils/getJoinKeyData';

interface submitToProblemArgs {
  key: string;
}

export default onCall<submitToProblemArgs>(async request => {
  const { key } = request.data ?? {};
  let keyData;
  try {
    keyData = await getJoinKeyData(key);
  } catch (e: any) {
    return {
      success: false,
      errorCode: e.errorCode,
      message: e.message,
    };
  }

  const groupData = await getFirestore()
    .collection('groups')
    .doc(keyData.groupId)
    .get()
    .then(snapshot => snapshot.data());

  return {
    success: true,
    name: groupData?.name,
  };
});
