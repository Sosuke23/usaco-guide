import firestore from '@google-cloud/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';

let backupsClient:
  | InstanceType<typeof firestore.v1.FirestoreAdminClient>
  | undefined;

export default onSchedule(
  {
    schedule: 'every 24 hours',
  },
  _event => {
    // Instantiate lazily so functions that import index.ts do not eagerly load gRPC on cold start.
    if (!backupsClient) {
      backupsClient = new firestore.v1.FirestoreAdminClient();
    }
    const bucket = 'gs://backups.usaco.guide';
    const projectId = process.env.GCP_PROJECT || process.env.GCLOUD_PROJECT;
    const databaseName = backupsClient.databasePath(projectId, '(default)');

    return backupsClient
      .exportDocuments({
        name: databaseName,
        outputUriPrefix: bucket,
        // Leave collectionIds empty to export all collections
        collectionIds: [],
      })
      .then(responses => {
        const response = responses[0];
        console.log(`Operation Name: ${response['name']}`);
      })
      .catch(err => {
        console.error(err);
        throw new Error('Export operation failed');
      });
  }
);
