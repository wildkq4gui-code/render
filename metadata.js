import jsmediatags from 'jsmediatags';

export const extractMetadata = (file) => {
  return new Promise((resolve) => {
    // Handle large files with timeout
    const timeout = setTimeout(() => {
      console.warn('Metadata extraction timeout');
      resolve({
        ...getDefaultMetadata(file),
        hasError: true,
        errorMessage: 'Metadata extraction timed out. Using file name as title.',
      });
    }, 5000);

    try {
      jsmediatags.read(file, {
        onSuccess: (tag) => {
          clearTimeout(timeout);
          const tags = tag.tags;
          resolve({
            title: tags.title || file.name.replace(/\.[^/.]+$/, ''),
            artist: tags.artist || 'Unknown Artist',
            album: tags.album || 'Unknown Album',
            year: tags.year || '',
            picture: tags.picture ? formatPicture(tags.picture) : null,
            hasError: false,
          });
        },
        onError: (error) => {
          clearTimeout(timeout);
          console.warn('Metadata extraction failed:', error);
          resolve({
            ...getDefaultMetadata(file),
            hasError: true,
            errorMessage: 'Could not read audio metadata. Using file name as title.',
          });
        },
      });
    } catch (error) {
      clearTimeout(timeout);
      console.error('Error initializing metadata reader:', error);
      resolve({
        ...getDefaultMetadata(file),
        hasError: true,
        errorMessage: 'Failed to read audio metadata. Using file name as title.',
      });
    }
  });
};

const getDefaultMetadata = (file) => {
  return {
    title: file.name.replace(/\.[^/.]+$/, ''),
    artist: 'Unknown Artist',
    album: 'Unknown Album',
    year: '',
    picture: null,
  };
};

const formatPicture = (picture) => {
  try {
    const { data, format } = picture;
    let base64String = '';
    for (let i = 0; i < data.length; i++) {
      base64String += String.fromCharCode(data[i]);
    }
    return `data:${format};base64,${window.btoa(base64String)}`;
  } catch (error) {
    console.warn('Failed to format album art:', error);
    return null;
  }
};

export const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds) || !isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const formatFileSize = (bytes) => {
  if (!bytes || isNaN(bytes)) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
};
