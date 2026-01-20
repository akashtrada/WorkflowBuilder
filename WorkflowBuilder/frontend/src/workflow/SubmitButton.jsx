import { useState } from 'react';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';
import ApiResponseAlert from '../nucleus/atom/ApiResponseAlert';
import { SrvcGetPipelineInfo } from '../srvc/SrvcGetPipelineInfo';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [alertState, setAlertState] = useState({
        open: false,
        type: 'success',
        data: null,
        error: null,
    });

    const handleSubmit = async () => {
        if (nodes.length === 0 && edges.length === 0) {
            setAlertState({
                open: true,
                type: 'error',
                data: null,
                error: 'Pipeline contains no nodes or edges.',
            });
            return;
        }

        try {
            const data = await SrvcGetPipelineInfo(nodes, edges);

            setAlertState({
                open: true,
                type: 'success',
                data: data,
                error: null,
            });
        } catch (error) {
            setAlertState({
                open: true,
                type: 'error',
                data: null,
                error: error.message,
            });
        }
    };

    const handleClose = () => {
        setAlertState({ ...alertState, open: false });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <ApiResponseAlert
                open={alertState.open}
                type={alertState.type}
                data={alertState.data}
                error={alertState.error}
                onClose={handleClose}
            />
            <button
                type="button"
                onClick={handleSubmit}
                style={{
                    backgroundColor: '#625afa',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    paddingTop: '12px',
                    paddingBottom: '12px',
                    paddingRight: '8px',
                    paddingLeft: '8px',
                    borderRadius: '8px',
                    outline: 'none',
                    border: 'none',
                    cursor: 'pointer',
                }}
            >
                Submit
            </button>
        </div>
    );
}
