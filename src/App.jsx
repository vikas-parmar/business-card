import {
  Box,
  Button,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LogoDevIcon from "@mui/icons-material/LogoDev";

const profileImage =
  "https://pbs.twimg.com/profile_images/2128101576913088512/QT5OV9VB_400x400.jpg";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/heyvikasparmar",
    icon: <FacebookIcon />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/heyvikasparmar",
    icon: <InstagramIcon />,
  },
  {
    label: "X",
    href: "https://x.com/heyvikasparmar",
    icon: <span style={{ fontSize: "1.5rem", fontWeight: 700 }}>X</span>,
  },
  {
    label: "DEV",
    href: "https://dev.to/heyvikasparmar",
    icon: <LogoDevIcon />,
  },
];

const contactButtonSx = {
  flex: "1 1 8rem",
  minHeight: 48,
  borderRadius: 1.5,
  borderColor: "#dadce0",
  color: "#202124",
  bgcolor: "#ffffff",
  fontWeight: 600,
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    borderColor: "#b8b8b8",
    color: "#202124",
    bgcolor: "#f5f5f5",
    boxShadow: "none",
  },
  "&:active": {
    bgcolor: "#e8eaed",
  },
  "&.Mui-focusVisible": {
    outline: "2px solid #262626",
    outlineOffset: "2px",
  },
};

const App = () => (
  <Box
    component="main"
    sx={{
      minHeight: "100vh",
      px: { xs: 1.5, sm: 3 },
      py: { xs: 2, sm: 5 },
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      bgcolor: "secondary.main",
    }}
  >
    <Box
      sx={{
        width: "min(480px, 100%)",
        overflow: "hidden",
        borderRadius: 2,
        bgcolor: "#262626",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.24)",
      }}
    >
      <Box
        component="img"
        src={profileImage}
        alt="Vikas Parmar"
        width={400}
        height={400}
        loading="eager"
        decoding="async"
        sx={{
          display: "block",
          width: "100%",
          height: "auto",
          aspectRatio: "1",
          objectFit: "cover",
        }}
      />

      <Box sx={{ px: { xs: 2.5, sm: 4 }, pt: { xs: 3, sm: 4 }, pb: 3 }}>
        <Box component="header" sx={{ textAlign: "center" }}>
          <Typography
            component="h1"
            variant="h4"
            fontWeight={700}
            color="white"
            sx={{ fontSize: { xs: "1.75rem", sm: "2rem" }, lineHeight: 1.2 }}
          >
            Vikas Parmar
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              mt: 0.75,
              color: "#f3bf99",
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            Applied AI &amp; Full-Stack Product Engineer
          </Typography>
          <Link
            href="https://vikasparmar.com"
            target="_blank"
            rel="noopener noreferrer"
            underline="none"
            variant="body2"
          >
            vikasparmar.com
          </Link>
        </Box>

        <Stack
          direction="row"
          spacing={1.5}
          justifyContent="center"
          alignItems="stretch"
          flexWrap="wrap"
          useFlexGap
          sx={{ my: 3 }}
        >
          <Button
            component="a"
            href="mailto:office.vikasparmar@gmail.com"
            variant="outlined"
            startIcon={<EmailOutlinedIcon sx={{ color: "#5f6368" }} />}
            sx={contactButtonSx}
          >
            Email
          </Button>
          <Button
            component="a"
            href="https://www.linkedin.com/in/heyvikasparmar"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            startIcon={<LinkedInIcon sx={{ color: "#0a66c2" }} />}
            sx={contactButtonSx}
          >
            LinkedIn
          </Button>
        </Stack>

        <Box component="section" aria-labelledby="about-heading">
          <Typography
            id="about-heading"
            component="h2"
            variant="h5"
            color="white"
            fontWeight={600}
            sx={{ mb: 1.5 }}
          >
            About
          </Typography>
          <Stack spacing={1.5}>
            <Typography variant="body2" color="white" sx={{ lineHeight: 1.7 }}>
              Hi, I’m <strong>Vikas Parmar</strong>, an{" "}
              <strong>Applied AI &amp; Full-Stack Product Engineer</strong> and
              the founder of <strong>Occyra</strong>. I build and ship web
              products end to end, from the interface people use to the backend
              infrastructure that keeps it running.
            </Typography>
            <Typography variant="body2" color="white" sx={{ lineHeight: 1.7 }}>
              I work on AI features and workflows, and care about how people
              find the products I build through search and AI answers. At
              Occyra, I’m building tools for digital invitations, event pages,
              and RSVPs.
            </Typography>
            <Typography variant="body2" color="white" sx={{ lineHeight: 1.7 }}>
              On Medium, I write about what I’m building, the decisions behind
              it, and what I learn along the way—from applied AI and full-stack
              development to getting a product to its first users.
            </Typography>
            <Typography variant="body2" color="white" sx={{ lineHeight: 1.7 }}>
              I’m open to <strong>engineering roles</strong> and{" "}
              <strong>MVP projects</strong>. Explore my work at{" "}
              <Link
                href="https://vikasparmar.com"
                target="_blank"
                rel="noopener noreferrer"
                color="inherit"
              >
                vikasparmar.com
              </Link>
              .
            </Typography>
          </Stack>
        </Box>
      </Box>

      <Stack
        component="footer"
        direction="row"
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{
          py: 1.5,
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {socialLinks.map(({ label, href, icon }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            sx={{
              display: "grid",
              width: 40,
              height: 40,
              placeItems: "center",
              color: "#f3bf99",
              "&:hover": { color: "white" },
            }}
          >
            {icon}
          </Link>
        ))}
      </Stack>
    </Box>
  </Box>
);

export default App;
