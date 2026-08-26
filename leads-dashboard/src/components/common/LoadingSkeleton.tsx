import { Card, CardContent, Skeleton, Box } from '@mui/material';

export default function LoadingSkeleton() {
  return (
    <Card>
      <CardContent>
        <Skeleton variant="text" width="30%" height={32} />
        <Box mt={2} display="flex" flexDirection="column" gap={1}>
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} variant="rectangular" height={36} />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
