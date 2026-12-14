import { FieldValue } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { GroupData } from '../../../models/groups/groups';
import { getFirestore } from '../firebase';
import getMembershipKey from './utils/getMembershipKey';
import getPermissionLevel from './utils/getPermissionLevel';

interface LeaveGroupArgs {
  groupId: string;
}

export default onCall<LeaveGroupArgs>(async request => {
  const { groupId } = request.data ?? {};
  const callerUid = request.auth?.uid;

  if (!callerUid) {
    throw new HttpsError('unauthenticated', 'Caller must be logged in.');
  }

  const db = getFirestore();
  const groupRef = db.collection('groups').doc(groupId);
  const groupDataSnapshot = await groupRef.get();

  if (!groupDataSnapshot.exists) {
    return {
      success: false,
      errorCode: 'GROUP_NOT_FOUND',
    };
  }

  const groupData = groupDataSnapshot.data() as GroupData;
  const permissionLevel = getPermissionLevel(callerUid, groupData);

  if (permissionLevel === 'NOT_MEMBER') {
    return {
      success: false,
      errorCode: 'GROUP_NOT_FOUND',
    };
  }

  if (
    permissionLevel === 'OWNER' &&
    groupData.ownerIds.filter(id => id !== callerUid).length === 0
  ) {
    return {
      success: false,
      errorCode: 'SOLE_OWNER',
    };
  }

  const batch = db.batch();
  batch.update(groupRef, {
    [getMembershipKey(permissionLevel)]: FieldValue.arrayRemove(callerUid),
  });
  batch.delete(groupRef.collection('leaderboard').doc(callerUid));

  await batch.commit();

  return { success: true };
});
