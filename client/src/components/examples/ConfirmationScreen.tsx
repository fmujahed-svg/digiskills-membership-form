import ConfirmationScreen from '../ConfirmationScreen';

export default function ConfirmationScreenExample() {
  return (
    <ConfirmationScreen
      language="ar"
      referenceNumber="DS2025-0042"
      onDownload={() => console.log('Download PDF clicked')}
    />
  );
}
