
import Icon from "./Icon";

interface FeatureCardProps {
  iconName: string;
  title: string;
  description: string;
  delay?: number;
}

export default function FeatureCard({ iconName, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <Icon name={iconName} className="mb-4" />
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
