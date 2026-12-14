import { getAuth } from 'firebase-admin/auth';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { getFirebaseApp } from './firebase';

interface SetUserClaimsRequest {
  target: string;
  // default true
  merge?: boolean;
  claims: Record<string, unknown>;
}

export default onCall<SetUserClaimsRequest>(async request => {
  const { target, claims, merge } = request.data ?? {};
  const callerUid = request.auth?.uid;

  if (!callerUid) {
    throw new HttpsError('unauthenticated', 'Caller must be logged in.');
  }

  const auth = getAuth(getFirebaseApp());
  const caller = await auth.getUser(callerUid);

  if (
    !caller.customClaims?.isAdmin &&
    !['BKFOe33Ym7Pc7aQuET57MiljpF03', '7G0y8xGyv4gkowb33Vmn478znod2'].includes(
      callerUid
    )
  ) {
    throw new HttpsError('permission-denied', 'Not an admin!');
  }

  let newClaims: Record<string, unknown>;
  if (merge !== false) {
    const targetUser = await auth.getUser(target);
    const oldClaims = targetUser.customClaims ?? {};
    newClaims = {
      ...oldClaims,
      ...claims,
    };
  } else {
    newClaims = claims;
  }

  await auth.setCustomUserClaims(target, newClaims);
});
