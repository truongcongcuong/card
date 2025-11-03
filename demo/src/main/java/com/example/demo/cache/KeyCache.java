package com.example.demo.cache;

import java.io.FileReader;
import java.io.IOException;
import java.io.Reader;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.security.KeyFactory;
import java.security.NoSuchAlgorithmException;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;

import org.bouncycastle.asn1.pkcs.PrivateKeyInfo;
import org.bouncycastle.openssl.PEMParser;
import org.bouncycastle.openssl.jcajce.JcaPEMKeyConverter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import lombok.Getter;

@Component
@Getter
public class KeyCache {

//	@Value("classpath:key/private.pem")
	private Resource privateKeyRes;
//	@Value("classpath:key/public.pem")
	private Resource publicKeyRes;

	private final PrivateKey privateKey;
	private final PublicKey publicKey;

	public KeyCache() throws Exception {
		this.privateKey = loadPrivateKey();
		System.out.println("Private Key Loaded Successfully!");
		this.publicKey = loadPublicKey();
		System.out.println("Public Key Loaded Successfully!");
	}

	private PrivateKey loadPrivateKey() throws IOException, InvalidKeySpecException, NoSuchAlgorithmException {
//		String key = "-----BEGIN EC PRIVATE KEY-----\r\n"
//				+ "MHcCAQEEILz8AcGcnW2Yop7ScpQfH00NgdEmiNGwQmexJt6yO5KYoAoGCCqGSM49\r\n"
//				+ "AwEHoUQDQgAEDtHcqP+WkaEQhHoKNBlFl0tWqVHv27Fco42iaVJLqZWvRlTfUIT1\r\n"
//				+ "YRxQXMKjuZEKZNqfwUYAZ2CAn0RoZ76a1Q==\r\n" + "-----END EC PRIVATE KEY-----\r\n" + "";
//
//		key = key.replace("-----BEGIN EC PRIVATE KEY-----", "").replace("-----END EC PRIVATE KEY-----", "")
//				.replaceAll("\\s", "");
//		System.out.println("PRIVATE : " + key);
//		byte[] decodedKey = Base64.getDecoder().decode(key);
//		return KeyFactory.getInstance("EC").generatePrivate(new PKCS8EncodedKeySpec(decodedKey));
		try (Reader keyReader = new FileReader("src/main/resources/key/private.pem");
				PEMParser pemParser = new PEMParser(keyReader)) {

			Object object = pemParser.readObject();
			if (!(object instanceof PrivateKeyInfo)) {
				throw new IllegalArgumentException("Invalid private key format");
			}

			// Convert SEC1 to PKCS#8
			JcaPEMKeyConverter converter = new JcaPEMKeyConverter();
			return converter.getPrivateKey((PrivateKeyInfo) object);
		}
	}

	private PublicKey loadPublicKey() throws Exception {
		String key = "-----BEGIN PUBLIC KEY-----\r\n"
				+ "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEDtHcqP+WkaEQhHoKNBlFl0tWqVHv\r\n"
				+ "27Fco42iaVJLqZWvRlTfUIT1YRxQXMKjuZEKZNqfwUYAZ2CAn0RoZ76a1Q==\r\n" + "-----END PUBLIC KEY-----\r\n"
				+ "".replace("-----BEGIN PUBLIC KEY-----", "").replace("-----END PUBLIC KEY-----", "").replaceAll("\\s",
						"");
		System.out.println("PUBLIC : " + key);
		byte[] decodedKey = Base64.getDecoder().decode(key);
		return KeyFactory.getInstance("EC").generatePublic(new X509EncodedKeySpec(decodedKey));
	}

}
