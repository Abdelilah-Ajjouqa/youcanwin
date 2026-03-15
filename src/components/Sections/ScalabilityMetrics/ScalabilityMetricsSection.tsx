import { metrics } from "./ScalabilityMetrics.data";

const ScalabilityMetricsSection = () => {
    return (
        <>
            <section className="border-y border-gray-100 bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between text-center">
                    {metrics.map((metric) => {
                        const Icon = metric.icon;
                        return (
                            <div key={metric.title} className={metric.wrapperClassName}>
                                <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                    <Icon size={25} />
                                </div>
                                <div className="font-bold">{metric.title}</div>
                                <div className="text-xs text-gray-500">{metric.description}</div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    )
}

export default ScalabilityMetricsSection;