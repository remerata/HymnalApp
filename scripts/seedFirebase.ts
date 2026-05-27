import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import { hymns } from '../data/hymns';

async function seedFirebase() {
  try {
    console.log('Starting Firebase seed...');
    const hymnsCollection = collection(db, 'hymns');
    let uploadedCount = 0;
    let skippedCount = 0;

    for (const hymn of hymns) {
      try {
        // Check if hymn already exists
        const existingQuery = query(hymnsCollection, where('number', '==', hymn.number));
        const existingDocs = await getDocs(existingQuery);

        if (existingDocs.empty) {
          // Add hymn to Firestore
          await addDoc(hymnsCollection, {
            id: hymn.id,
            number: hymn.number,
            title: hymn.title,
            category: hymn.category,
            firstLine: hymn.firstLine,
            lyrics: hymn.lyrics,
            createdAt: new Date(),
          });
          uploadedCount++;
          console.log(`✓ Uploaded: ${hymn.number} - ${hymn.title}`);
        } else {
          skippedCount++;
          console.log(`⊘ Already exists: ${hymn.number} - ${hymn.title}`);
        }
      } catch (error) {
        console.error(`✗ Error uploading ${hymn.number} - ${hymn.title}:`, error);
      }
    }

    console.log('\n=== SEED COMPLETE ===');
    console.log(`Uploaded: ${uploadedCount}`);
    console.log(`Skipped: ${skippedCount}`);
    console.log(`Total processed: ${uploadedCount + skippedCount}/${hymns.length}`);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

// Run the seed
seedFirebase();
