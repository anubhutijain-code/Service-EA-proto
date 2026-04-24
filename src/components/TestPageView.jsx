import { PrimaryButton } from 'asana/web/ui/buttons/primary_button';
import { useServices } from '../contexts/ServicesContext';

export default function TestPageView() {
  const services = useServices();

  return (
    <div style={{ padding: '32px 32px 64px' }}>
      <PrimaryButton services={services}>Primary button</PrimaryButton>
    </div>
  );
}
