import { Alert, AlertTitle, IconButton, Box } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';
import CloseIcon from '@mui/icons-material/Close';

const containerStyle = {
    position: 'fixed',
    bottom: '20px',
    left: '20px',
    width: '320px',
    zIndex: 1000,
};

const alertStyle = {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
};

const closeButtonStyle = {
    backgroundColor: '#625afa',
    border: '1px solid #625afa',
    color: 'white',
    '&:hover': {
        backgroundColor: '#625afa',
    },
};

export default function ApiResponseAlert({ open, type, data, error, onClose }) {
    if (!open) return null;

    return (
        <Box sx={containerStyle}>
            <Alert
                severity={type}
                icon={type === 'success' ? <CheckIcon /> : <ErrorIcon />}
                action={
                    <IconButton
                        size="small"
                        onClick={onClose}
                        sx={closeButtonStyle}
                    >
                        <CloseIcon fontSize="small" />
                    </IconButton>
                }
                sx={alertStyle}
            >
                <AlertTitle>
                    {type === 'success' ? 'Pipeline Analysis Result' : 'Error'}
                </AlertTitle>
                {type === 'success' && data && (
                    <>
                        <div>Nodes: {data.num_nodes}</div>
                        <div>Edges: {data.num_edges}</div>
                        <div>Is DAG: {data.is_dag ? 'Yes' : 'No'}</div>
                    </>
                )}
                {type === 'error' && (
                    <div>{error || 'Something went wrong'}</div>
                )}
            </Alert>
        </Box>
    );
}