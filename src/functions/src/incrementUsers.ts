import { getDatabase } from 'firebase-admin/database';
import * as functions from 'firebase-functions/v1';
import { getFirebaseApp } from './firebase';

export default functions.auth.user().onCreate(() => {
  return getDatabase(getFirebaseApp())
    .ref('/num_users')
    .transaction(legacyUserCount => {
      return (legacyUserCount || 0) + 1;
    });
});
