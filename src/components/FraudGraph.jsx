import React from 'react';
import CytoscapeComponent from 'react-cytoscapejs';

const FraudGraph = ({ elements }) => {
    const layout = {
        name: 'cose',
        animate: true,
        padding: 50,
        nodeDimensionsIncludeLabels: true,
        randomize: true, // Randomize initial positions
        componentSpacing: 100,
        nodeRepulsion: 800000, // Increased to push nodes apart
        idealEdgeLength: 200, // Increased for spacing
        edgeElasticity: 100,
        nestingFactor: 5,
        gravity: 80,
        numIter: 1000,
        initialTemp: 200,
        coolingFactor: 0.95,
        minTemp: 1.0
    };

    const stylesheet = [
        {
            selector: 'node',
            style: {
                'background-color': '#94a3b8',
                'label': 'data(label)',
                'color': '#475569',
                'font-size': '12px',
                'text-valign': 'bottom',
                'text-halign': 'center',
                'text-wrap': 'wrap',
                'width': 40,
                'height': 40,
                'border-width': 2,
                'border-color': '#fff',
                'font-weight': 600
            }
        },
        {
            selector: 'node[type="Order"]',
            style: {
                'shape': 'round-rectangle',
                'background-color': '#10b981', // Emerald 500
                'width': 50,
                'height': 50,
                'color': '#065f46'
            }
        },
        {
            selector: 'node[type="Order"][status="Flagged"]',
            style: {
                'background-color': '#ef4444', // Red 500
                'border-color': '#fecaca',
                'border-width': 4,
                'color': '#991b1b'
            }
        },
        {
            selector: 'node[type="Customer"]',
            style: {
                'shape': 'ellipse',
                'background-color': '#3b82f6', // Blue 500
                'color': '#1e40af'
            }
        },
        {
            selector: 'node[type="IP"]',
            style: {
                'shape': 'hexagon',
                'background-color': '#f59e0b', // Amber 500
                'color': '#92400e'
            }
        },
        {
            selector: 'node[type="CreditCard"]',
            style: {
                'shape': 'diamond',
                'background-color': '#8b5cf6', // Violet 500
                'color': '#5b21b6'
            }
        },
        {
            selector: 'edge',
            style: {
                'width': 2,
                'line-color': '#cbd5e1',
                'target-arrow-color': '#cbd5e1',
                'target-arrow-shape': 'triangle',
                'curve-style': 'bezier',
                'label': 'data(label)',
                'font-size': '10px',
                'color': '#64748b',
                'text-rotation': 'autorotate',
                'text-background-opacity': 1,
                'text-background-color': '#f8fafc',
                'text-background-padding': '3px',
                'text-background-shape': 'roundrectangle'
            }
        },
        {
            selector: 'edge[label="USED_IP"]',
            style: {
                'line-style': 'dashed'
            }
        }
    ];

    const cyRef = React.useRef(null);

    React.useEffect(() => {
        if (cyRef.current) {
            // Force layout run after a short delay to ensure modal is rendered
            const runLayout = () => {
                const cy = cyRef.current;
                if (!cy || cy.destroyed()) return;

                try {
                    const layoutInstance = cy.layout(layout);
                    layoutInstance.run();
                    cy.fit();
                    cy.center();
                } catch (e) {
                    console.error("Layout error:", e);
                }
            };

            // Immediate run
            runLayout();

            // Delayed run for modal animation
            const timer = setTimeout(runLayout, 350);
            return () => clearTimeout(timer);
        }
    }, [elements]);

    return (
        <CytoscapeComponent
            elements={elements}
            style={{ width: '100%', height: '100%' }}
            stylesheet={stylesheet}
            layout={layout}
            minZoom={0.5}
            maxZoom={2}
            cy={(cy) => { cyRef.current = cy; }}
        />
    );
};

export default FraudGraph;
